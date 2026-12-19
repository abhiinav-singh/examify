export interface OtpMailResult {
  delivered: boolean;
  provider?: "resend" | "console";
  error?: string;
}

/**
 * Delivers a 6-digit login verification code to the user's email/Gmail.
 *
 * Ready for Gmail/email integration:
 * 1) Set RESEND_API_KEY (+ optional EXAMIFY_EMAIL_FROM) in .env.local for instant API delivery.
 * 2) Or replace the Resend block with nodemailer Gmail SMTP using your Gmail App Password.
 * 3) For local terminal-only testing, explicitly set EXAMIFY_ALLOW_CONSOLE_OTP=true in .env.local.
 *    (Codes are NEVER returned in the API response or shown in the browser.)
 */
export async function sendOtpEmail(toEmail: string, code: string): Promise<OtpMailResult> {
  const resendApiKey = process.env.RESEND_API_KEY;
  const fromAddress = process.env.EXAMIFY_EMAIL_FROM || "EXAMIFY <onboarding@resend.dev>";

  if (resendApiKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [toEmail],
          subject: "Your EXAMIFY Verification Code",
          text: `Your EXAMIFY Semester 4 sign-in code is: ${code}\n\nThis code expires in 10 minutes. If you did not request it, ignore this email.`,
          html: `
            <div style="font-family:Inter,Arial,sans-serif;max-width:460px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
              <h2 style="margin:0 0 12px;color:#0A1628;font-size:20px;">EXAMIFY Sign-In Code</h2>
              <p style="margin:0 0 16px;color:#475569;font-size:14px;">Use the verification code below to access your Semester 4 workspace. It expires in 10 minutes.</p>
              <div style="background:#0A1628;color:#ffffff;font-size:28px;font-weight:700;letter-spacing:6px;text-align:center;padding:16px;border-radius:8px;">
                ${code}
              </div>
              <p style="margin:16px 0 0;color:#64748b;font-size:12px;">If you did not request this code, you can safely ignore this email.</p>
            </div>
          `,
        }),
      });

      if (!response.ok) {
        const body = await response.text();
        console.error("[EXAMIFY Mail] Resend error:", response.status, body);
        return {
          delivered: false,
          error: "Could not deliver the verification email right now. Please try again later.",
        };
      }

      return { delivered: true, provider: "resend" };
    } catch (error) {
      console.error("[EXAMIFY Mail] Network error:", error);
      return {
        delivered: false,
        error: "Unable to reach email service. Please verify your network and mail config.",
      };
    }
  }

  if (
    process.env.NODE_ENV !== "production" &&
    process.env.EXAMIFY_ALLOW_CONSOLE_OTP === "true"
  ) {
    console.info(`\n[EXAMIFY LOCAL OTP] Email: ${toEmail} | Code: ${code} (expires in 10m)\n`);
    return { delivered: true, provider: "console" };
  }

  return {
    delivered: false,
    error:
      "Gmail verification provider is not configured yet. Add RESEND_API_KEY (or plug in Gmail SMTP in src/lib/mail.ts) to send login codes.",
  };
}
