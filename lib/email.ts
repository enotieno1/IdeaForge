import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const FROM = process.env.EMAIL_FROM ?? "IdeaForge <onboarding@ideaforge.app>";
const APP_URL = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

async function send(to: string, subject: string, html: string) {
  if (!resend) {
    // Dev fallback: log instead of sending, so local dev works with zero setup.
    console.log(`\n📧  [DEV EMAIL] To: ${to}\nSubject: ${subject}\n${html}\n`);
    return;
  }
  await resend.emails.send({ from: FROM, to, subject, html });
}

export async function sendVerificationEmail(to: string, token: string) {
  const url = `${APP_URL}/verify-email?token=${token}`;
  await send(
    to,
    "Verify your IdeaForge account",
    `<div style="font-family:sans-serif;max-width:480px;margin:auto">
      <h2 style="color:#3b6cff">Welcome to IdeaForge 🚀</h2>
      <p>Turn Ideas Into Reality — let's verify your email to get started.</p>
      <a href="${url}" style="display:inline-block;padding:12px 24px;background:linear-gradient(135deg,#3b6cff,#8b3bff);color:white;border-radius:8px;text-decoration:none;font-weight:600">Verify Email</a>
      <p style="color:#888;font-size:12px;margin-top:24px">If you didn't create an account, you can ignore this email.</p>
    </div>`
  );
}

export async function sendPasswordResetEmail(to: string, token: string) {
  const url = `${APP_URL}/reset-password?token=${token}`;
  await send(
    to,
    "Reset your IdeaForge password",
    `<div style="font-family:sans-serif;max-width:480px;margin:auto">
      <h2 style="color:#3b6cff">Reset your password</h2>
      <p>Click below to choose a new password. This link expires in 1 hour.</p>
      <a href="${url}" style="display:inline-block;padding:12px 24px;background:linear-gradient(135deg,#3b6cff,#8b3bff);color:white;border-radius:8px;text-decoration:none;font-weight:600">Reset Password</a>
      <p style="color:#888;font-size:12px;margin-top:24px">If you didn't request this, you can ignore this email.</p>
    </div>`
  );
}
