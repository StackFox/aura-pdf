import { Worker } from "bullmq";

// const connection = new IORedis({ maxRetriesPerRequest: null });

const worker = new Worker('file-upload-queue', async job => {
    if (job.name === 'cars') {
        console.log('JOB: ', job.data)
    }
}, {
    concurrency: 100, connection: {
        host: 'localhost',
        port: '6379',
    }
});