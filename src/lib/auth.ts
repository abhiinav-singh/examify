export type UserRole = "student" | "admin";

export interface SessionPayload {
  email: string;
  name: string;
  role: UserRole;
  semester: 4;
  exp: number; // Unix timestamp (seconds)
}

export const SESSION_COOKIE_NAME = "examify_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getSessionSecret(): string {
  const envSecret = process.env.EXAMIFY_SESSION_SECRET;
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  // Stable dev-only fallback across Next.js isolates in the same local machine runtime.
  // Always configure EXAMIFY_SESSION_SECRET in production.
  return "examify-local-dev-secret-change-me-in-production";
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(input: string): Uint8Array {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + "=".repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(getSessionSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function createSessionToken(
  payload: Omit<SessionPayload, "exp">
): Promise<string> {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = bytesToBase64Url(encoder.encode(JSON.stringify(fullPayload)));
  const key = await importHmacKey();
  const signatureBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payloadB64)
  );
  const sigB64 = bytesToBase64Url(new Uint8Array(signatureBuffer));
  return `${payloadB64}.${sigB64}`;
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<SessionPayload | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const key = await importHmacKey();
    const signatureBytes = base64UrlToBytes(sigB64);
    const sigCopy = new Uint8Array(signatureBytes.byteLength);
    sigCopy.set(signatureBytes);

    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigCopy,
      encoder.encode(payloadB64)
    );
    if (!valid) return null;

    const json = decoder.decode(base64UrlToBytes(payloadB64));
    const parsed = JSON.parse(json) as Partial<SessionPayload>;

    if (
      typeof parsed.email !== "string" ||
      typeof parsed.name !== "string" ||
      (parsed.role !== "student" && parsed.role !== "admin") ||
      parsed.semester !== 4 ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }

    if (parsed.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }

    return parsed as SessionPayload;
  } catch {
    return null;
  }
}

export function sanitizeNextPath(raw: string | null | undefined, fallback = "/dashboard"): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return fallback;
  }
  if (raw.startsWith("/login") || raw.startsWith("/signup") || raw.startsWith("/api")) {
    return fallback;
  }
  return raw;
}

export function isAdminEmailAllowed(email: string): boolean {
  const configured = process.env.EXAMIFY_ADMIN_EMAILS ?? "";
  const list = configured
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (list.length === 0) return false;
  return list.includes(email.trim().toLowerCase());
}

export function deriveDisplayName(email: string, providedName?: string): string {
  const trimmed = providedName?.trim();
  if (trimmed) return trimmed;
  const local = email.split("@")[0] ?? "Student";
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}
