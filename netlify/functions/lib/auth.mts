import crypto from "node:crypto";
import { getDataStore, type AdminUserRecord } from "./store.mts";

const COOKIE_NAME = "csc_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 15; // 15 minutes sliding/inactivity window

// Ephemeral fallback secret per process if ADMIN_SESSION_SECRET is not set in local dev
const EPHEMERAL_DEV_SECRET = crypto.randomBytes(32).toString("hex");

import fs from "node:fs";
import path from "node:path";

function getEnv(key: string): string | undefined {
  if (typeof Netlify !== "undefined" && Netlify.env) {
    const val = Netlify.env.get(key);
    if (val) return val;
  }
  if (process.env[key]) return process.env[key];

  // Local dev fallback: read gitignored .env if Vite didn't inject non-VITE_ vars
  try {
    const envPath = path.resolve(process.cwd(), ".env");
    if (fs.existsSync(envPath)) {
      const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const eqIdx = trimmed.indexOf("=");
        if (eqIdx === -1) continue;
        const k = trimmed.slice(0, eqIdx).trim();
        if (k === key) {
          return trimmed.slice(eqIdx + 1).trim();
        }
      }
    }
  } catch {
    // ignore
  }
  return undefined;
}

function getSessionSecret(): string {
  return getEnv("ADMIN_SESSION_SECRET") || EPHEMERAL_DEV_SECRET;
}

export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const usedSalt = salt || crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, usedSalt, 64).toString("hex");
  return { hash: derived, salt: usedSalt };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const stored = Buffer.from(hash, "hex");
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

/**
 * Single Owner Admin setup:
 * Never hardcodes credentials in source code.
 * Reads ADMIN_EMAIL and ADMIN_INITIAL_PASSWORD from server environment variables.
 */
export async function getOrSeedAdminUser(): Promise<AdminUserRecord | null> {
  const store = getDataStore();
  const existing = (await store.get("adminUser", { type: "json" })) as AdminUserRecord | null;
  if (existing && existing.email && existing.passwordHash && existing.salt) {
    return existing;
  }

  const envEmail = getEnv("ADMIN_EMAIL")?.trim().toLowerCase();
  const envPassword = getEnv("ADMIN_INITIAL_PASSWORD");
  if (!envEmail || !envPassword) {
    return null;
  }

  const { hash, salt } = hashPassword(envPassword);
  const record: AdminUserRecord = {
    email: envEmail,
    passwordHash: hash,
    salt,
    updatedAt: new Date().toISOString(),
  };
  await store.setJSON("adminUser", record);
  return record;
}

export async function updateAdminPassword(newPassword: string): Promise<void> {
  const store = getDataStore();
  const current = await getOrSeedAdminUser();
  if (!current) {
    throw new Error("Owner admin is not configured.");
  }
  const { hash, salt } = hashPassword(newPassword);
  const updated: AdminUserRecord = {
    email: current.email,
    passwordHash: hash,
    salt,
    updatedAt: new Date().toISOString(),
  };
  await store.setJSON("adminUser", updated);
}

export function createSessionToken(email: string): string {
  const payload = {
    email,
    role: "owner_admin",
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(
  token: string
): { email: string; role: string; exp: number } | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;
    const expectedSig = crypto
      .createHmac("sha256", getSessionSecret())
      .update(encoded)
      .digest("base64url");

    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }

    const decoded = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as {
      email: string;
      role: string;
      exp: number;
    };
    if (
      !decoded.email ||
      decoded.role !== "owner_admin" ||
      !decoded.exp ||
      decoded.exp < Date.now()
    ) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function parseCookie(req: Request, name: string): string | null {
  const cookieHeader = req.headers.get("cookie") || "";
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    const val = pair.slice(idx + 1).trim();
    if (key === name) {
      return decodeURIComponent(val);
    }
  }
  return null;
}

export async function requireAdmin(req: Request): Promise<{ email: string } | null> {
  const token = parseCookie(req, COOKIE_NAME);
  if (!token) return null;
  const session = verifySessionToken(token);
  if (!session) return null;

  const owner = await getOrSeedAdminUser();
  if (!owner || owner.email.toLowerCase() !== session.email.toLowerCase()) {
    return null;
  }

  return { email: owner.email };
}

export function buildSessionCookieHeader(token: string, isProd: boolean): string {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
  ];
  if (isProd) {
    parts.push("Secure");
  }
  return parts.join("; ");
}

export function buildLogoutCookieHeader(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
