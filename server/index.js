import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { Queue } from 'bullmq'

const queue = new Queue('file-upload-queue', {
  connection: {
    host: 'localhost',
    port: '6379',
  }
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
  console.log(req)
  await queue.add('file-ready', JSON.stringify({
    filename: req.file.originalname,
    source: req.file.destination,
    path: req.file.path,
  }))
  res.json({ message: 'file uploaded successfully' }, { status: 200 })
})

app.listen(port, () => {
  console.log(`server running on port ${port}`)
})
