import { BRAND } from "@/lib/content";

export async function POST(request: Request) {
  const formData = await request.formData();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return Response.json({ error: "Name, email, and message are required." }, { status: 400 });
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${BRAND.contact.email}`, {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        phone,
        message,
        _subject: `Website enquiry from ${name}`,
        _template: "table",
        _captcha: "false",
      }),
    });

    if (!response.ok) {
      return Response.json({ error: "The email service rejected the request." }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "The email service is unavailable." }, { status: 502 });
  }
}
