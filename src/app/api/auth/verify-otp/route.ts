import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  createSessionToken,
  deriveDisplayName,
  isAdminEmailAllowed,
  isValidEmail,
} from "@/lib/auth";
import { verifyStoredOtp } from "@/lib/otp-store";

export async function POST(request: Request) {
  let body: { email?: string; code?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  const code = (body.code ?? "").trim();

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  if (!/^\d{6}$/.test(code.replace(/\s+/g, ""))) {
    return NextResponse.json(
      { error: "Enter the 6-digit verification code sent to your email." },
      { status: 400 }
    );
  }

  const verified = verifyStoredOtp(email, code);
  if (!verified.ok) {
    return NextResponse.json({ error: verified.reason }, { status: 401 });
  }

  if (verified.role === "admin" && !isAdminEmailAllowed(email)) {
    return NextResponse.json(
      { error: "This email is not authorized for the Admin Console." },
      { status: 403 }
    );
  }

  const name = deriveDisplayName(email, verified.name);
  const token = await createSessionToken({
    email,
    name,
    role: verified.role,
    semester: 4,
  });

  const response = NextResponse.json({
    ok: true,
    user: {
      email,
      name,
      role: verified.role,
      semester: 4,
    },
  });

  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  return response;
}
