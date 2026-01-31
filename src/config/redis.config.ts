import { Redis } from 'ioredis'
import env from './env.js'

export const connection = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
  tls: {},
  maxRetriesPerRequest: null,
})
