import nodemailer from 'nodemailer';

const port = Number(process.env.SMTP_PORT ?? 587);
const transport = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST, port, secure: port === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    })
  : null;

export async function sendMail({ to, subject, text }) {
  if (!transport) {
    console.log(`\n[email not configured, printing instead]\nTo: ${to}\nSubject: ${subject}\n${text}\n`);
    return;
  }
  await transport.sendMail({ from: process.env.MAIL_FROM ?? 'Meemos <no-reply@meemos.app>', to, subject, text });
}
