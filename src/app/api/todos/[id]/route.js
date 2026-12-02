import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import {
  updateTodoCompleted,
  updateTodoDetails,
  getTodoById,
  deleteTodo,
} from "@/dao/todosDao";
import { validateTodoDetails } from "@/lib/validation";

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function PATCH(request, { params }) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ message: "Not logged in" }, { status: 401 });
  }

  const id = parseId((await params).id);
  if (!id) {
    return NextResponse.json({ message: "Invalid todo id" }, { status: 400 });
  }

  let body;
  try {
    body = (await request.json()) ?? {};
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  try {
    let changes;

    if (body.completed !== undefined) {
      // Toggle completion
      if (typeof body.completed !== "boolean") {
        return NextResponse.json(
          { message: "completed must be true or false" },
          { status: 400 },
        );
      }
      changes = await updateTodoCompleted(id, user.id, body.completed);
    } else if (body.title !== undefined) {
      // Edit the details
      const { error, value } = validateTodoDetails(body);
      if (error) {
        return NextResponse.json({ message: error }, { status: 400 });
      }
      changes = await updateTodoDetails(
        id,
        user.id,
        value.title,
        value.description,
        value.scheduledDate,
      );
    } else {
      return NextResponse.json(
        { message: "Nothing to update" },
        { status: 400 },
      );
    }

    if (changes === 0) {
      return NextResponse.json({ message: "Todo not found" }, { status: 404 });
    }

    const todo = await getTodoById(id, user.id);
    return NextResponse.json(todo);
  } catch (error) {
    console.error("Updating todo failed:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}

export async function DELETE(request, { params }) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ message: "Not logged in" }, { status: 401 });
  }

  const id = parseId((await params).id);
  if (!id) {
    return NextResponse.json({ message: "Invalid todo id" }, { status: 400 });
  }

  try {
    const changes = await deleteTodo(id, user.id);
    if (changes === 0) {
      return NextResponse.json({ message: "Todo not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Todo deleted" });
  } catch (error) {
    console.error("Deleting todo failed:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
