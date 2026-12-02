export function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export function validateTodoDetails(body) {
  const title = String(body.title ?? "").trim();
  const description = String(body.description ?? "").trim();
  const scheduledDate = body.scheduledDate || null;

  if (!title || title.length > 200) {
    return { error: "Title is required (max 200 characters)" };
  }
  if (description.length > 2000) {
    return { error: "Description is too long (max 2000 characters)" };
  }
  if (scheduledDate !== null && !isValidDate(String(scheduledDate))) {
    return { error: "Scheduled date must be a real date like 2026-11-24" };
  }

  return { value: { title, description, scheduledDate } };
}
