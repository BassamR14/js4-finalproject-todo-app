import db from "@/lib/db";

// SQLite stores completed as 0/1, the rest of the app gets true/false
function mapTodoRow(row) {
  return {
    id: Number(row.id),
    userId: Number(row.user_id),
    title: row.title,
    description: row.description,
    completed: Boolean(row.completed),
    scheduledDate: row.scheduled_date,
    createdAt: row.created_at,
  };
}

export async function getTodos(userId) {
  const { rows } = await db.execute({
    sql: "SELECT * FROM todos WHERE user_id = ? ORDER BY created_at, id",
    args: [userId],
  });
  return rows.map((row) => mapTodoRow(row));
}

export async function getTodoById(id, userId) {
  const { rows } = await db.execute({
    sql: "SELECT * FROM todos WHERE id = ? AND user_id = ?",
    args: [id, userId],
  });
  return rows[0] ? mapTodoRow(rows[0]) : null;
}

export async function createTodo(userId, title, description, scheduledDate) {
  const result = await db.execute({
    sql: `INSERT INTO todos (user_id, title, description, scheduled_date)
          VALUES (?, ?, ?, ?)`,
    args: [userId, title, description ?? "", scheduledDate ?? null],
  });
  return Number(result.lastInsertRowid);
}

export async function updateTodoCompleted(id, userId, completed) {
  const result = await db.execute({
    sql: "UPDATE todos SET completed = ? WHERE id = ? AND user_id = ?",
    args: [completed ? 1 : 0, id, userId],
  });

  // 0 = not found, or not this user's todo
  return result.rowsAffected;
}

export async function updateTodoDetails(
  id,
  userId,
  title,
  description,
  scheduledDate,
) {
  const result = await db.execute({
    sql: `UPDATE todos SET title = ?, description = ?, scheduled_date = ?
          WHERE id = ? AND user_id = ?`,
    args: [title, description, scheduledDate, id, userId],
  });
  return result.rowsAffected;
}

export async function deleteTodo(id, userId) {
  const result = await db.execute({
    sql: "DELETE FROM todos WHERE id = ? AND user_id = ?",
    args: [id, userId],
  });
  return result.rowsAffected;
}
