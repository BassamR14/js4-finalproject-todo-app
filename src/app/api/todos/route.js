import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getTodos, createTodo, getTodoById } from "@/dao/todosDao";

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ message: "Not logged in" }, { status: 401 });
  }

  try {
    const todos = await getTodos(user.id);
    return NextResponse.json(todos);
  } catch (error) {
    console.error("Fetching todos failed:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ message: "Not logged in" }, { status: 401 });
  }

  let body;
  try {
    body = (await request.json()) ?? {};
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  const description = String(body.description ?? "").trim();
  const scheduledDate = body.scheduledDate ?? null;

  if (!title || title.length > 200) {
    return NextResponse.json(
      { message: "Title is required (max 200 characters)" },
      { status: 400 },
    );
  }
  if (description.length > 2000) {
    return NextResponse.json(
      { message: "Description is too long (max 2000 characters)" },
      { status: 400 },
    );
  }
  if (scheduledDate !== null && !isValidDate(String(scheduledDate))) {
    return NextResponse.json(
      { message: "scheduledDate must be a real date like 2026-11-24" },
      { status: 400 },
    );
  }

  try {
    const id = await createTodo(user.id, title, description, scheduledDate);
    const newTodo = await getTodoById(id, user.id);

    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    console.error("Creating todo failed:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
