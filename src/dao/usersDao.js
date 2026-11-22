import db from "@/lib/db";

export async function createUser(email, passwordHash) {
  try {
    const result = await db.execute({
      sql: "INSERT INTO users (email, password_hash) VALUES (?, ?)",
      args: [email, passwordHash],
    });

    //lastInsertRowid is the id the database gives the new row, as bigInt which js can't read
    return Number(result.lastInsertRowid);
  } catch (error) {
    if (error.message.includes("UNIQUE constraint failed")) {
      throw new Error("Email is already registered");
    }
    throw error;
  }
}

// For login: returns the password_hash so you can compare it
export async function getUserByEmail(email) {
  const { rows } = await db.execute({
    sql: "SELECT id, email, password_hash FROM users WHERE email = ?",
    args: [email],
  });
  return rows[0] ? { ...rows[0] } : null;
}

// For everything after login: never returns the hash
export async function getUserById(id) {
  const { rows } = await db.execute({
    sql: "SELECT id, email, created_at FROM users WHERE id = ?",
    args: [id],
  });
  return rows[0] ? { ...rows[0] } : null;
}
