import type { Job } from 'bullmq'
import type { EmailJobData } from './email.types.js'
import { sendResetPasswordEmail, sendVerificationEmail } from '../services/email.service.js'

const SENDER_EMAIL = 'Workdeck <hello@updates.workdeck.space>'

export async function handleEmailJob(job: Job<EmailJobData>) {
  try {
    const { user, url, template } = job.data

    switch (template) {
      case 'VERIFY_EMAIL':
        await sendVerificationEmail(SENDER_EMAIL, user.email, user.name, url)
        break
      case 'RESET_PASSWORD':
        await sendResetPasswordEmail(SENDER_EMAIL, user.email, user.name, url)
        break
      default:
        throw new Error(`Unknown email template: ${template}`)
    }
  }
  catch (error) {
    console.warn('Email job failed:', job.id, error)
    throw error
  }
}
