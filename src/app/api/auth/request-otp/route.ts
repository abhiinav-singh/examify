import { NextResponse } from "next/server";
import { isAdminEmailAllowed, isValidEmail, type UserRole } from "@/lib/auth";
import { deleteOtp, generateAndStoreOtp } from "@/lib/otp-store";
import { sendOtpEmail } from "@/lib/mail";

export async function POST(request: Request) {
  let body: { email?: string; role?: string; name?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  const role: UserRole = body.role === "admin" ? "admin" : "student";
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : undefined;

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid Gmail or email address." },
      { status: 400 }
    );
  }

  if (role === "admin" && !isAdminEmailAllowed(email)) {
    return NextResponse.json(
      {
        error:
          "This email is not authorized for the Admin Console. Configure EXAMIFY_ADMIN_EMAILS on the server.",
      },
      { status: 403 }
    );
  }

  const otpResult = generateAndStoreOtp(email, role, name);
  if (!otpResult.ok) {
    return NextResponse.json(
      { error: otpResult.reason, retryAfterSeconds: otpResult.retryAfterSeconds },
      { status: 429 }
    );
  }

  const mailResult = await sendOtpEmail(email, otpResult.code);
  if (!mailResult.delivered) {
    deleteOtp(email);
    return NextResponse.json(
      {
        error: mailResult.error ?? "Unable to send verification code.",
        code: "MAIL_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "A 6-digit verification code has been sent to your email.",
    provider: mailResult.provider,
  });
}
