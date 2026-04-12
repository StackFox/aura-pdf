import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { Queue } from 'bullmq'
import { QdrantVectorStore } from '@langchain/qdrant';
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { GoogleGenAI } from "@google/genai";

dotenv.config({ path: '.env.local' });

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY, });
const REDIS_HOST = process.env.REDIS_HOST ?? '127.0.0.1'
const REDIS_PORT = Number(process.env.REDIS_PORT ?? 6379)

const queue = new Queue('file-upload-queue', {
  connection: {
    host: REDIS_HOST,
    port: REDIS_PORT,
  }
})

queue.on('error', (error) => {
  console.error(`Queue connection error (${REDIS_HOST}:${REDIS_PORT}):`, error.message)
  console.error('Start Valkey/Redis with: docker compose up -d valkey')
})

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, `${uniqueSuffix}-${file.originalname}`)
  }
})

const upload = multer({ storage: storage })

const app = express()
app.use(cors());
const port = 8000

// check if server is running
app.get('/', (req, res) => {
  res.json({ status: 'All good' })
})

// upload pdf
app.post('/upload/pdf', upload.single('pdf'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'pdf file is required' })
  }

  try {
    const job = await queue.add('file-ready', JSON.stringify({
      filename: req.file.originalname,
      source: req.file.destination,
      path: req.file.path,
    }))

    return res.status(200).json({
      message: 'file uploaded successfully',
      jobId: job.id,
    })
  } catch (error) {
    console.error('Failed to enqueue uploaded file:', error)
    return res.status(503).json({
      message: 'Upload received but queue service is unavailable. Start Valkey/Redis and retry.',
    })
  }
})

app.get('/upload/status/:jobId', async (req, res) => {
  const { jobId } = req.params

  try {
    const job = await queue.getJob(jobId)

    if (!job) {
      return res.status(404).json({ message: 'job not found' })
    }

    const state = await job.getState()
    const progress = typeof job.progress === 'number' ? job.progress : 0

    return res.status(200).json({
      jobId,
      state,
      progress,
      failedReason: job.failedReason ?? null,
    })
  } catch (error) {
    console.error('GET /upload/status failed:', error)
    return res.status(500).json({ message: 'failed to fetch upload status' })
  }
})

app.listen(port, () => {
  console.log(`server running on port ${port}`)
})

app.get('/chat', async (req, res) => {
  const userQuery = req.query.message;

  if (!process.env.GOOGLE_API_KEY) {
    return res.status(500).json({ error: 'GOOGLE_API_KEY is not configured' })
  }

  if (!process.env.QDRANT_URL) {
    return res.status(500).json({ error: 'QDRANT_URL is not configured' })
  }

  try {
    const embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: process.env.GOOGLE_API_KEY,
      model: 'gemini-embedding-001'
    });

    const vectorStore = await QdrantVectorStore.fromExistingCollection(
      embeddings,
      {
        url: process.env.QDRANT_URL,
        collectionName: 'pdf-docs',
      }
    );

    const retriever = vectorStore.asRetriever({
      searchType: 'mmr',
      searchKwargs: {
        fetchK: 2,
      },
    });

    const result = await retriever.invoke(userQuery);

    if (!result || result.length === 0) {
      return res.status(404).json({
        error: 'No matching document context found. Upload and process a PDF first.',
      })
    }

    const context = result
      .map((doc, index) => `Chunk ${index + 1} (page ${doc.metadata?.page ?? 'unknown'}):\n${doc.pageContent}`)
      .join('\n\n');

    const chatResult = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: `You are a helpful AI assistant. Answer the user's query using only the provided PDF context. If context is insufficient, say so.\n\nContext:\n${context}`,
      },
    })

    return res.status(200).json({
      answer: chatResult.text ?? '',
      docs: result
    })
  } catch (error) {
    console.error('GET /chat failed:', error)

    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    const normalized = errorMessage.toLowerCase()

    if (normalized.includes('fetch failed') || normalized.includes('econnrefused')) {
      return res.status(503).json({
        error: 'Qdrant is unreachable. Start docker services and try again.',
        details: errorMessage,
      })
    }

    return res.status(500).json({
      error: 'Failed to process chat request',
      details: errorMessage,
    })
  }
})