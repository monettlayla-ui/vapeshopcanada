import nodemailer from "nodemailer";

// Preferred: send through the business mailbox itself (Hostinger SMTP). Falls back to Resend if configured.
export const smtpConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASSWORD);
export const resendConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.ORDER_FROM_EMAIL);
const fromAddress = () => process.env.ORDER_FROM_EMAIL || `Vape Shop Canada <${process.env.SMTP_USER}>`;

export async function sendMail(opts: { to: string; subject: string; text: string; html: string; replyTo?: string }) {
  // Resend first: it is plain HTTPS, so it also works on Cloudflare Workers (raw SMTP sockets do not).
  if (!resendConfigured() && smtpConfigured()) {
    const port = Number(process.env.SMTP_PORT ?? 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    });
    await transport.sendMail({
      from: fromAddress(),
      to: opts.to,
      subject: opts.subject,
      text: opts.text,
      html: opts.html,
      replyTo: opts.replyTo,
    });
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: fromAddress(),
      to: [opts.to],
      subject: opts.subject,
      text: opts.text,
      html: opts.html,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

