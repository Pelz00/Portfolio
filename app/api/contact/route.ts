import { NextResponse } from "next/server";
import { email as inbox } from "@/lib/data";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim().slice(0, 80);
  const email = String(body?.email ?? "").trim().slice(0, 120);
  const message = String(body?.message ?? "").trim().slice(0, 3000);

  if (body?.website) return NextResponse.json({ ok: true }); // spam bot
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email))
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const { BREVO_API_KEY, BREVO_SENDER } = process.env;
  if (!BREVO_API_KEY || !BREVO_SENDER)
    return NextResponse.json({ error: "Email not configured" }, { status: 503 });

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      sender: { email: BREVO_SENDER, name: "Portfolio" },
      to: [{ email: inbox }],
      replyTo: { email, name },
      subject: `Portfolio message from ${name}`,
      textContent: message,
    }),
  });

  if (!res.ok) console.error("Brevo error:", res.status, await res.text());

  return res.ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Send failed" }, { status: 502 });
}