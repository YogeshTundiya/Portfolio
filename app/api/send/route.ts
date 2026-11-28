import { NextRequest, NextResponse } from "next/server";

const corsHeaders = {
  "Access-Control-Allow-Credentials": "true",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,OPTIONS,PATCH,DELETE,POST,PUT",
  "Access-Control-Allow-Headers":
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders });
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
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, Email, and Message are required" },
      { status: 400, headers: corsHeaders }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Resend API key is not configured" },
      { status: 500, headers: corsHeaders }
    );
  }

  const dateString =
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }) + " (IST)";

  const escapedName = escapeHtml(name);
  const escapedEmail = escapeHtml(email);
  const escapedMessage = escapeHtml(message);

  const adminHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>New Inquiry Received</title>
</head>
<body style="margin:0;padding:0;background:#f9f9f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" bgcolor="#f9f9f6">
<tr>
<td align="center">
<table width="640" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;margin:40px auto;border-radius:24px;overflow:hidden;border:1px solid #e3e3de;">
  <tr>
    <td style="padding:30px 40px;">
      <table width="100%">
        <tr>
          <td align="left" style="font-size:24px;font-weight:800;color:#1c1c1a;letter-spacing:1px;text-transform:uppercase;">
            PORTFOLIO
          </td>
          <td align="right">
            <span style="font-size:11px;background:#FFF3EC;padding:10px 18px;border-radius:4px;color:#FA5F05;border:1px solid #FA5F05;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">
              ● New Client Inquiry
            </span>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:20px 40px 10px;">
      <div style="font-size:80px;font-weight:900;line-height:1;color:#ececec;letter-spacing:8px;">
        INQUIRY
      </div>
      <img src="https://yogesh-tundiya.vercel.app/assets/My.png" width="280" style="display:block;margin-top:-70px;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,0.05);" alt="Yogesh Tundiya">
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:10px 50px 20px;">
      <div style="font-size:12px;letter-spacing:3px;font-weight:bold;color:#7a7a72;text-transform:uppercase;margin-bottom:20px;">
        Submission Details
      </div>
      <h1 style="font-size:36px;line-height:44px;color:#1c1c1a;margin:0;font-weight:800;">
        New Lead from ${escapedName}
      </h1>
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:25px;text-align:left;font-size:14px;line-height:24px;color:#1c1c1a;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f0f0eb;color:#7a7a72;width:30%;font-weight:600;">Client Name:</td>
          <td style="padding:10px 0;border-bottom:1px solid #f0f0eb;font-weight:500;">${escapedName}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f0f0eb;color:#605D5B;font-weight:600;">Client Email:</td>
          <td style="padding:10px 0;border-bottom:1px solid #f0f0eb;font-weight:500;"><a href="mailto:${escapedEmail}" style="color:#FA5F05;text-decoration:none;">${escapedEmail}</a></td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f0f0eb;color:#605D5B;font-weight:600;">Submitted At:</td>
          <td style="padding:10px 0;border-bottom:1px solid #f0f0eb;font-weight:500;">${dateString}</td>
        </tr>
      </table>
      <p style="font-size:15px;line-height:26px;color:#0B0C0D;margin-top:25px;text-align:left;background:#F6F6F6;border-left:3px solid #FA5F05;padding:20px;">
        <strong>Project Brief:</strong><br>
        "${escapedMessage}"
      </p>
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:10px 40px 40px;">
      <a href="mailto:${escapedEmail}" style="display:inline-block;background:#0B0C0D;color:#ffffff;text-decoration:none;padding:18px 42px;font-weight:bold;letter-spacing:1px;font-size:13px;text-transform:uppercase;">
        Reply to ${escapedName}
      </a>
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:35px;background:#f9f9f6;font-size:12px;color:#7a7a72;border-top:1px solid #e3e3de;">
      This notification was sent from your portfolio contact form.<br><br>
      &copy; 2026 Yogesh Tundiya. All rights reserved.
    </td>
  </tr>
</table>
</td>
</tr>
</table>
</body>
</html>`;

  const clientHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Thank You for Getting in Touch</title>
</head>
<body style="margin:0;padding:0;background:#f9f9f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" bgcolor="#f9f9f6">
<tr>
<td align="center">
<table width="640" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;margin:40px auto;border-radius:24px;overflow:hidden;border:1px solid #e3e3de;">
  <tr>
    <td style="padding:30px 40px;">
      <table width="100%">
        <tr>
          <td align="left" style="font-size:24px;font-weight:800;color:#1c1c1a;letter-spacing:1px;text-transform:uppercase;">
            PORTFOLIO
          </td>
          <td align="right">
            <span style="font-size:11px;background:#FFF3EC;padding:10px 18px;border-radius:4px;color:#FA5F05;border:1px solid #FA5F05;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">
              ● Available for Freelance
            </span>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:20px 40px 10px;">
      <div style="font-size:80px;font-weight:900;line-height:1;color:#ececec;letter-spacing:8px;">
        YOGESH
      </div>
      <img src="https://yogesh-tundiya.vercel.app/assets/My.png" width="280" style="display:block;margin-top:-70px;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,0.05);" alt="Yogesh Tundiya">
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:10px 50px 20px;">
      <div style="font-size:12px;letter-spacing:3px;font-weight:bold;color:#7a7a72;text-transform:uppercase;margin-bottom:20px;">
        MESSAGE RECEIVED
      </div>
      <h1 style="font-size:36px;line-height:44px;color:#1c1c1a;margin:0;font-weight:800;">
        Thank You for Reaching Out!
      </h1>
      <p style="font-size:16px;line-height:28px;color:#605D5B;margin-top:20px;max-width:480px;text-align:left;background:#F6F6F6;border-left:3px solid #FA5F05;padding:20px;">
        <strong>Hello ${escapedName},</strong><br><br>
        I have received your project inquiry and message brief. I will review the details and get back to you within 24 to 48 hours.<br><br>
        <strong>Your Project Brief:</strong><br>
        "${escapedMessage}"
      </p>
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:10px 40px 40px;">
      <a href="https://yogesh-tundiya.vercel.app/" style="display:inline-block;background:#0B0C0D;color:#ffffff;text-decoration:none;padding:18px 42px;font-weight:bold;letter-spacing:1px;font-size:13px;text-transform:uppercase;">
        Visit Portfolio
      </a>
    </td>
  </tr>
  <tr>
    <td style="padding:0 40px;">
      <hr style="border:none;border-top:1px solid #e3e3de;">
    </td>
  </tr>
  <tr>
    <td style="padding:35px 40px;">
      <table width="100%">
        <tr>
          <td align="center">
            <div style="font-size:24px;font-weight:800;color:#0B0C0D;">B.Tech</div>
            <div style="font-size:12px;color:#605D5B;margin-top:4px;">Information Technology</div>
          </td>
          <td align="center">
            <div style="font-size:24px;font-weight:800;color:#0B0C0D;">8+</div>
            <div style="font-size:12px;color:#605D5B;margin-top:4px;">Shipped Systems</div>
          </td>
          <td align="center">
            <div style="font-size:24px;font-weight:800;color:#0B0C0D;">IND</div>
            <div style="font-size:12px;color:#605D5B;margin-top:4px;">Gujarat, India</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td align="center" style="padding:35px;background:#F6F6F6;font-size:12px;color:#605D5B;border-top:1px solid #e3e3de;">
      This auto-reply was generated from the contact form on <a href="https://yogesh-tundiya.vercel.app/" style="color:#FA5F05;text-decoration:none;font-weight:600;">yogesh-tundiya.vercel.app</a>.<br><br>
      &copy; 2026 Yogesh Tundiya. All rights reserved.
    </td>
  </tr>
</table>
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
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: "yogeshtundiya945@gmail.com",
        subject: `[Inquiry] New project from ${escapedName}`,
        html: adminHtml,
      }),
    });

    const adminData = await adminEmailRes.json();
    if (!adminEmailRes.ok) {
      throw new Error(
        `Failed to send notification: ${adminData.message || adminEmailRes.statusText}`
      );
    }

    const clientEmailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Yogesh Tundiya <onboarding@resend.dev>",
        to: escapedEmail,
        subject: `Thank you for reaching out, ${escapedName}!`,
        html: clientHtml,
      }),
    });

    if (!clientEmailRes.ok) {
      const clientData = await clientEmailRes.json();
      console.error(
        "Failed to send auto-reply to client:",
        clientData.message || clientEmailRes.statusText
      );
    }

    return NextResponse.json(
      { success: true, message: "Emails processed successfully" },
      { status: 200, headers: corsHeaders }
    );
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Failed to send email";
    console.error("Error sending email:", errorMessage);
    return NextResponse.json(
      { error: errorMessage },
      { status: 500, headers: corsHeaders }
    );
  }
}
