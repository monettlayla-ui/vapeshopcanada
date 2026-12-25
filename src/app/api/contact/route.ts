import { NextResponse } from "next/server";
import { resendConfigured, sendMail, smtpConfigured } from "@/lib/mailer";

const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  const toEmail = process.env.ORDER_TO_EMAIL || process.env.SMTP_USER;
  if (!toEmail || !(smtpConfigured() || resendConfigured())) return fail("not_configured", 503);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return fail("Too many messages. Please try again later.", 429);

  let b: Record<string, unknown>;
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return fail("Invalid request.", 400);
  }
  if (b.website) return NextResponse.json({ ok: true });

  const t = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  const name = t(b.name, 200);
  const email = t(b.email, 200);
  const message = t(b.message, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please check your details and try again.", 400);

  try {
    await sendMail({
      to: toEmail,
      subject: `Website message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
      replyTo: email,
    });
  } catch (e) {
    console.error("Contact email failed", e);
    return fail("We could not send your message. Please try again later.", 502);
  }
  return NextResponse.json({ ok: true });
}
