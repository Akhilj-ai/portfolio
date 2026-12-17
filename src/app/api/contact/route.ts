import { site } from "@/lib/site";

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL) {
    return Response.json({ error: "Email delivery is not configured. Please email me directly." }, { status: 503 });
  }
  let data: Record<string, unknown>;
  try { data = await request.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  if (!data || typeof data !== "object" || Array.isArray(data)) return Response.json({ error: "Invalid request." }, { status: 400 });
  const { name, email, topic, message } = data;
  if (typeof name !== "string" || typeof email !== "string" || typeof topic !== "string" || typeof message !== "string" || !name.trim() || !message.trim() || name.length > 100 || email.length > 254 || topic.length > 100 || message.length > 5000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please check your details and try again." }, { status: 400 });
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL, to: [site.email], reply_to: email, subject: `Portfolio inquiry: ${topic}`, text: `Name: ${name}\nEmail: ${email}\nFocus: ${topic}\n\n${message}` }),
    });
    if (!response.ok) throw new Error("Delivery provider rejected the request");
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Delivery failed. Please email me directly." }, { status: 502 });
  }
}
