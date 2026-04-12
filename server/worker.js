import dotenv from "dotenv";
import fs from "fs/promises";
import { Worker } from "bullmq";
import { QdrantVectorStore } from "@langchain/qdrant";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

dotenv.config({ path: ".env.local" });
const REDIS_HOST = process.env.REDIS_HOST ?? '127.0.0.1'
const REDIS_PORT = Number(process.env.REDIS_PORT ?? 6379)

const worker = new Worker('file-upload-queue', async job => {
    {
        console.log('JOB: ', job.data)
        const data = JSON.parse(job.data)
        await job.updateProgress(5)
        /*
            Path: data.path,
            read the pdf from path,
            chunk the pdf,
            call the gemini embedding model for every chunk,
            store the chunk in qdrand db
        */

        // Load the PDF using pdfjs-dist
        const pdfBuffer = await fs.readFile(data.path);
        const pdfData = new Uint8Array(pdfBuffer);
        const pdf = await getDocument({ data: pdfData }).promise;
        await job.updateProgress(20)

        const docs = [];
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(" ");

            docs.push(new Document({
                pageContent: pageText,
                metadata: {
                    source: data.path,
                    page: i,
                    filename: data.filename,
                }
            }));

            if (i % 2 === 0 || i === pdf.numPages) {
                const parseProgress = 20 + Math.floor((i / pdf.numPages) * 30)
                await job.updateProgress(Math.min(parseProgress, 50))
            }
        }

        console.log('\nDOCS[0]:\n', docs[0])

        // Text splitter
        const textSplitter = new RecursiveCharacterTextSplitter({
            chunkSize: 1000,
            chunkOverlap: 200,
        });

        const allSplits = await textSplitter.splitDocuments(docs);
        await job.updateProgress(65)

        console.log("\n\nAllsplits.length: ", allSplits.length);


        const embeddings = new GoogleGenerativeAIEmbeddings({
            apiKey: process.env.GOOGLE_API_KEY,
            model: "gemini-embedding-001"
        });

        const vectorStore = await QdrantVectorStore.fromExistingCollection(
            embeddings,
            {
                url: process.env.QDRANT_URL,
                collectionName: "pdf-docs",
            }
        );
        await job.updateProgress(80)

        await vectorStore.addDocuments(allSplits);
        await job.updateProgress(100)
        console.log('✅ All Docs added to store')
    }
}, {
    concurrency: 100,
    connection: {
        host: REDIS_HOST,
        port: REDIS_PORT,
    }
});

worker.on('ready', () => {
    console.log(`Worker connected to queue on ${REDIS_HOST}:${REDIS_PORT}`)
})

worker.on('error', (error) => {
    console.error(`Worker queue connection error (${REDIS_HOST}:${REDIS_PORT}):`, error.message)
    console.error('Start Valkey/Redis with: docker compose up -d valkey')
})