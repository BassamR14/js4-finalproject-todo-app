import db from "@/lib/db";

export async function createSession(sessionId, userId, expiresAt) {
  await db.execute({
    sql: "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)",
    args: [sessionId, userId, expiresAt],
  });
}

// Returns the session together with its user, or null if there is no such session
// A JOIN combines the two tables in one query - for session id, also get matching row from users
export async function getSessionWithUser(sessionId) {
  const { rows } = await db.execute({
    sql: `SELECT sessions.id AS session_id,
                 sessions.expires_at,
                 users.id AS user_id,
                 users.email
          FROM sessions
          JOIN users ON users.id = sessions.user_id
          WHERE sessions.id = ?`,
    args: [sessionId],
  });
  return rows[0] ? { ...rows[0] } : null;
}

export async function deleteSession(sessionId) {
  const result = await db.execute({
    sql: "DELETE FROM sessions WHERE id = ?",
    args: [sessionId],
  });
  return result.rowsAffected;
}

// Housekeeping: removes sessions that have already expired
export async function deleteExpiredSessions() {
  const result = await db.execute({
    sql: "DELETE FROM sessions WHERE expires_at < ?",
    args: [new Date().toISOString()],
  });
  return result.rowsAffected;
}
