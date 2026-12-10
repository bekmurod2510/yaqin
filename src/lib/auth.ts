import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readDb, type User } from "./db";

/**
 * Login without a library:
 * - passwords are stored as "salt:hash" (scrypt) in data/db.json
 * - the session is a cookie "userId.signature"; the signature proves we issued it
 */
const SESSION_COOKIE = "yaqin_session";
/** Holds only the first name, so the header can show it. Never used to decide access. */
export const NAME_COOKIE = "yaqin_user";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

function secret(): string {
  const value = process.env.SESSION_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET is not set");
  }
  return "yaqin-dev-secret-not-for-production";
}

/** False when the site runs in production without SESSION_SECRET; login cannot work then. */
export function sessionReady(): boolean {
  try {
    secret();
    return true;
  } catch {
    return false;
  }
}

function sign(userId: string): string {
  return createHmac("sha256", secret()).update(userId).digest("hex");
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, 64);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function startSession(user: User): Promise<void> {
  const store = await cookies();
  const options = {
    path: "/",
    maxAge: THIRTY_DAYS,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
  };
  store.set(SESSION_COOKIE, `${user.id}.${sign(user.id)}`, {
    ...options,
    httpOnly: true,
  });
  store.set(NAME_COOKIE, user.name.split(" ")[0], options);
}

export async function endSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  store.delete(NAME_COOKIE);
}

export async function getCurrentUser(): Promise<User | null> {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!value) return null;

  const dot = value.lastIndexOf(".");
  const userId = value.slice(0, dot);
  try {
    const given = Buffer.from(value.slice(dot + 1));
    const expected = Buffer.from(sign(userId));
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
      return null;
    }
  } catch {
    return null; // no secret configured
  }

  const { users } = await readDb();
  return users.find((user) => user.id === userId) ?? null;
}

/** For pages that need a login: sends guests to /login and brings them back afterwards. */
export async function requireUser(returnTo: string): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  return user;
}

/** Only allow redirects to our own pages. */
export function safeNext(value: string | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return "/";
  }
  return value;
}
