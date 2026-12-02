import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getTodos, createTodo, getTodoById } from "@/dao/todosDao";
import { validateTodoDetails } from "@/lib/validation";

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

  const { error, value } = validateTodoDetails(body);
  if (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }

  try {
    const id = await createTodo(
      user.id,
      value.title,
      value.description,
      value.scheduledDate,
    );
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
