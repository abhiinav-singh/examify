import crypto from "crypto";
import type { UserRole } from "@/lib/auth";

interface OtpRecord {
  email: string;
  role: UserRole;
  name?: string;
  salt: string;
  codeHash: string;
  expiresAt: number;
  attempts: number;
  lastSentAt: number;
}

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const RESEND_COOLDOWN_MS = 60 * 1000; // 60 seconds
const MAX_ATTEMPTS = 5;

const globalForOtp = globalThis as typeof globalThis & {
  __examifyOtpStore?: Map<string, OtpRecord>;
};

function getStore(): Map<string, OtpRecord> {
  if (!globalForOtp.__examifyOtpStore) {
    globalForOtp.__examifyOtpStore = new Map<string, OtpRecord>();
  }
  return globalForOtp.__examifyOtpStore;
}

function hashCode(code: string, salt: string): string {
  return crypto.createHash("sha256").update(`${salt}:${code}`).digest("hex");
}

export function generateAndStoreOtp(
  email: string,
  role: UserRole,
  name?: string
): { ok: true; code: string } | { ok: false; reason: string; retryAfterSeconds?: number } {
  const key = email.trim().toLowerCase();
  const store = getStore();
  const existing = store.get(key);
  const now = Date.now();

  if (existing && now - existing.lastSentAt < RESEND_COOLDOWN_MS) {
    const waitSeconds = Math.ceil(
      (RESEND_COOLDOWN_MS - (now - existing.lastSentAt)) / 1000
    );
    return {
      ok: false,
      reason: `Please wait ${waitSeconds}s before requesting another verification code.`,
      retryAfterSeconds: waitSeconds,
    };
  }

  const code = String(crypto.randomInt(100000, 1000000));
  const salt = crypto.randomBytes(16).toString("hex");
  store.set(key, {
    email: key,
    role,
    name: name?.trim() || undefined,
    salt,
    codeHash: hashCode(code, salt),
    expiresAt: now + OTP_TTL_MS,
    attempts: 0,
    lastSentAt: now,
  });

  return { ok: true, code };
}

export function deleteOtp(email: string): void {
  getStore().delete(email.trim().toLowerCase());
}

export function verifyStoredOtp(
  email: string,
  submittedCode: string
):
  | { ok: true; role: UserRole; name?: string }
  | { ok: false; reason: string } {
  const key = email.trim().toLowerCase();
  const store = getStore();
  const record = store.get(key);

  if (!record) {
    return {
      ok: false,
      reason: "No active verification code found. Please request a new code.",
    };
  }

  if (Date.now() > record.expiresAt) {
    store.delete(key);
    return {
      ok: false,
      reason: "Verification code expired. Please request a new code.",
    };
  }

  if (record.attempts >= MAX_ATTEMPTS) {
    store.delete(key);
    return {
      ok: false,
      reason: "Too many incorrect attempts. Please request a new verification code.",
    };
  }

  const normalized = submittedCode.replace(/\s+/g, "");
  const expected = Buffer.from(record.codeHash, "hex");
  const actual = Buffer.from(hashCode(normalized, record.salt), "hex");

  const match =
    expected.length === actual.length && crypto.timingSafeEqual(expected, actual);

  if (!match) {
    record.attempts += 1;
    store.set(key, record);
    const remaining = Math.max(0, MAX_ATTEMPTS - record.attempts);
    return {
      ok: false,
      reason:
        remaining > 0
          ? `Invalid verification code. ${remaining} attempt(s) remaining.`
          : "Too many incorrect attempts. Please request a new verification code.",
    };
  }

  store.delete(key);
  return { ok: true, role: record.role, name: record.name };
}
