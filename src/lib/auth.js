import { randomBytes, createHash } from "node:crypto";
import { cookies } from "next/headers";
import {
  createSession,
  getSessionWithUser,
  deleteSession,
} from "@/dao/sessionsDao";

const SESSION_COOKIE = "session";
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// Turns a token into the value that is stored in the database
function hashToken(token) {
  // Create a hashing object configured to use the SHA-256 algorithm, pass token to hashing process, represent the resulting hash as a hexadecimal string
  return createHash("sha256").update(token).digest("hex");
}

export async function startSession(userId) {
  // Gives 32 bytes from the operating system’s secure random generator, and turns them into text.
  const token = randomBytes(32).toString("base64url");
  const sessionId = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  await createSession(sessionId, userId, expiresAt.toISOString());

  const cookieStore = await cookies();

  // .set method takes name, value, options{ httpOnly, secure, sameSite, path, expires }
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true, // Stops JavaScript in the page from reading the cookie
    secure: process.env.NODE_ENV === "production", // Browser only sends the cookie over HTTPS
    sameSite: "lax", // Defends against cross-site request forgery
    path: "/", // Cookie is available across the entire site
    expires: expiresAt, // Browser drops it after 7 days
  });
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const sessionId = hashToken(token);
  const session = await getSessionWithUser(sessionId);
  if (!session) return null;

  if (new Date(session.expires_at) <= new Date()) {
    await deleteSession(sessionId);
    return null;
  }

  return { id: session.user_id, email: session.email };
}

export async function endSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) await deleteSession(hashToken(token));
  cookieStore.delete(SESSION_COOKIE);
}
