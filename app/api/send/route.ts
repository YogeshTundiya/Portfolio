import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 4;

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  const clientIp = forwarded ? forwarded.split(",")[0].trim() : "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers so automated bots do not retry
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot.length > 0) {
    return NextResponse.json({ success: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, Email, and Message are required." },
      { status: 400 }
    );
  }

  if (name.length > 100 || email.length > 160 || message.length > 3000) {
    return NextResponse.json(
      { error: "Input exceeds maximum allowed length." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Mail service is not configured on this environment." },
      { status: 500 }
    );
  }

  const fromSender =
    process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  const submittedAt =
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }) + " (IST)";

  const escapedName = escapeHtml(name);
  const escapedEmail = escapeHtml(email);
  const escapedMessage = escapeHtml(message).replace(/\n/g, "<br>");

  const adminHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>New Portfolio Inquiry</title>
</head>
<body style="margin:0;padding:28px 16px;background:#F6F6F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F1012;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D8D8D2;padding:32px;">
    <tr>
      <td style="border-bottom:1px solid #E5E5E0;padding-bottom:16px;">
        <div style="font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#DF4F00;">
          Portfolio Contact Submission
        </div>
        <h1 style="margin:8px 0 0;font-size:24px;line-height:1.25;color:#0F1012;">
          New message from ${escapedName}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding-top:20px;font-size:14px;line-height:1.6;">
        <p style="margin:0 0 8px;"><strong>Sender:</strong> ${escapedName}</p>
        <p style="margin:0 0 8px;"><strong>Reply-To Email:</strong> <a href="mailto:${escapedEmail}" style="color:#DF4F00;">${escapedEmail}</a></p>
        <p style="margin:0 0 20px;"><strong>Submitted At:</strong> ${submittedAt}</p>
        <div style="padding:18px;background:#F6F6F4;border:1px solid #E5E5E0;font-size:15px;line-height:1.65;">
          ${escapedMessage}
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;

  try {
    const adminEmailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromSender,
        to: "yogeshtundiya945@gmail.com",
        reply_to: email,
        subject: `[Portfolio] New inquiry from ${name}`,
        html: adminHtml,
      }),
    });

    const adminData = await adminEmailRes.json();
    if (!adminEmailRes.ok) {
      throw new Error(
        adminData?.message || adminEmailRes.statusText || "Resend API error"
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Failed to send message.";
    console.error("Contact API error:", errorMessage);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
