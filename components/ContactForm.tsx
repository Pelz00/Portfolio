"use client";
import { FormEvent, useState } from "react";
import { email } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={send} className="grid gap-4 font-semibold">
      <label className="grid gap-1">Name<input className="rounded-md border border-line bg-white p-3 font-normal transition focus:-translate-y-0.5 focus:border-blue focus:shadow-lg focus:outline-none" name="name" required maxLength={80} /></label>
      <label className="grid gap-1">Email<input className="rounded-md border border-line bg-white p-3 font-normal transition focus:-translate-y-0.5 focus:border-blue focus:shadow-lg focus:outline-none" name="email" type="email" required maxLength={120} /></label>
      <label className="grid gap-1">Message<textarea className="rounded-md border border-line bg-white p-3 font-normal transition focus:-translate-y-0.5 focus:border-blue focus:shadow-lg focus:outline-none" name="message" rows={5} required maxLength={3000} /></label>
      <input name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="justify-self-start rounded-md bg-blue px-6 py-3 text-white transition hover:-translate-y-1 hover:shadow-xl active:scale-95 disabled:animate-pulse" disabled={status === "sending"}>
        {status === "sending" ? "Sending message" : "Send message"}
      </button>
      <p role="status" className={status === "error" ? "text-red-600" : "text-green-700"}>
        {status === "sent" && "Message sent."}
        {status === "error" && `Message not sent. Email me at ${email} instead.`}
      </p>
    </form>
  );
}
