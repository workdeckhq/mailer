import { resend } from '../config/resend.config.js'
import ResetPassword from '../templates/ResetPassword.js'
import VerifyEmail from '../templates/VerifyEmail.js'

export async function sendVerificationEmail(sender_email: string, recipient_email: string, recipient_name: string, url: string) {
  await resend.emails.send({
    from: sender_email,
    to: [recipient_email],
    subject: 'Verify email',
    react: VerifyEmail({ userFirstname: recipient_name, url }),
  })
}

export async function sendResetPasswordEmail(sender_email: string, recipient_email: string, recipient_name: string, url: string) {
  await resend.emails.send({
    from: sender_email,
    to: [recipient_email],
    subject: 'Reset your password',
    react: ResetPassword({ name: recipient_name, url }),
  })
}
