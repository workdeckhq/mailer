/* eslint-disable node/prefer-global/process */
import path from 'node:path'
import { config } from 'dotenv'
import { expand } from 'dotenv-expand'
import z from 'zod'

expand(config({
  path: path.resolve(
    process.cwd(),
    process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
  ),
}))

const EnvSchema = z.object({
  NODE_ENV: z.string().default('development'),
  REDIS_HOST: z.string(),
  REDIS_PORT: z.coerce.number(),
  REDIS_PASSWORD: z.string(),
  RESEND_API_KEY: z.string(),
})

type env = z.infer<typeof EnvSchema>

// eslint-disable-next-line ts/no-redeclare
const env = EnvSchema.parse(process.env)

export default env
