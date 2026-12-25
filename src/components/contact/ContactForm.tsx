"use client";

import { useState, type FormEvent } from "react";

const input =
  "w-full rounded-[3px] border border-slate-300 bg-white px-3 text-[15px] text-slate-800 shadow-sm outline-none focus:border-blue-600";
const label = "mb-1 block text-[13px] font-bold text-slate-900";
const sub = "mt-1 block text-[13px] text-slate-900";
const Required = () => <span className="text-red-600"> *</span>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = `${f.get("first") ?? ""} ${f.get("last") ?? ""}`.trim();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: String(f.get("email") ?? ""),
          message: String(f.get("message") ?? ""),
          website: String(f.get("website") ?? ""),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      setError(data.error === "not_configured" ? "Messages are temporarily unavailable. Please email us directly." : data.error || "Something went wrong.");
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    }
    setStatus("error");
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-[455px] space-y-6">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <fieldset>
        <legend className={label}>
          Name
          <Required />
        </legend>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <input name="first" required aria-label="First name" autoComplete="given-name" className={`${input} h-10`} />
            <span className={sub}>First</span>
          </div>
          <div>
            <input name="last" required aria-label="Last name" autoComplete="family-name" className={`${input} h-10`} />
            <span className={sub}>Last</span>
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="contact-email" className={label}>
          Email
          <Required />
        </label>
        <input id="contact-email" name="email" type="email" required autoComplete="email" className={`${input} h-10`} />
      </div>

      <div>
        <label htmlFor="contact-message" className={label}>
          Message
          <Required />
        </label>
        <textarea id="contact-message" name="message" required rows={5} className={`${input} py-2`} />
      </div>

      <div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="h-11 rounded-sm bg-blue-600 px-8 text-[15px] font-semibold text-white transition hover:bg-blue-700"
        >
          {status === "sending" ? "Sending..." : "Send"}
        </button>
        {status === "sent" && <p className="mt-3 text-sm text-green-700">Thank you. Your message has been sent.</p>}
        {status === "error" && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </div>
    </form>
  );
}
