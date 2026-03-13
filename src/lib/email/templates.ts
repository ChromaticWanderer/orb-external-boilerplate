import { resend, EMAIL_FROM } from "./client";

/**
 * Send a welcome email to a new user.
 */
export async function sendWelcomeEmail(to: string, name: string) {
  return resend.emails.send({
    from: EMAIL_FROM,
    to,
    subject: "Welcome!",
    html: `
      <h1>Welcome, ${name}!</h1>
      <p>Thanks for signing up. We're glad to have you on board.</p>
      <p>If you have any questions, just reply to this email.</p>
    `,
  });
}

/**
 * Send an email verification link.
 */
export async function sendVerificationEmail(
  to: string,
  verificationUrl: string
) {
  return resend.emails.send({
    from: EMAIL_FROM,
    to,
    subject: "Verify your email address",
    html: `
      <h1>Verify your email</h1>
      <p>Click the link below to verify your email address:</p>
      <p><a href="${verificationUrl}">Verify Email</a></p>
      <p>If you didn't create an account, you can safely ignore this email.</p>
    `,
  });
}

/**
 * Send a password reset link.
 */
export async function sendPasswordResetEmail(
  to: string,
  resetUrl: string
) {
  return resend.emails.send({
    from: EMAIL_FROM,
    to,
    subject: "Reset your password",
    html: `
      <h1>Reset your password</h1>
      <p>Click the link below to reset your password:</p>
      <p><a href="${resetUrl}">Reset Password</a></p>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request a password reset, you can safely ignore this email.</p>
    `,
  });
}
