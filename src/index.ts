import { Worker } from 'bullmq'
import { connection } from './config/redis.config.js'
import { handleEmailJob } from './jobs/email.job.js'

const worker = new Worker('email-queue', handleEmailJob, {
  connection,
  concurrency: 4,
})

worker.on('completed', (job) => {
  console.warn(`job ${job.id} completed`)
})

worker.on('error', (job) => {
  console.warn(`job ${job.name} failed`)
})
