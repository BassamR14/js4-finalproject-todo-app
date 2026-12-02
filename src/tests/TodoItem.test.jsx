import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoItem from "@/components/TodoItem";
import { expect, test, vi } from "vitest";

const testTodo = {
  id: 1,
  userId: 1,
  title: "Buy milk",
  description: "Two liters, semi-skimmed",
  completed: false,
  scheduledDate: "2026-12-01",
  createdAt: "2026-11-27 13:00:00",
};

const completedTodo = { ...testTodo, completed: true };

test("Renders a todo item with complete button", () => {
  render(<TodoItem todo={testTodo} />);
  expect(screen.getByRole("heading", { name: "Buy milk" })).toBeInTheDocument();
  expect(screen.getByText("Two liters, semi-skimmed")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Complete" })).toBeInTheDocument();
});

test("Render a completed todo item, i.e. complete button is not there & title has a strike through", () => {
  render(<TodoItem todo={completedTodo} />);
  expect(screen.getByRole("heading", { name: "Buy milk" })).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Complete" }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Buy milk" })).toHaveClass(
    "line-through",
  );
});

test("Clicking Complete calls handleComplete with the todo id", async () => {
  const user = userEvent.setup();
  const handleComplete = vi.fn();

  render(<TodoItem todo={testTodo} handleComplete={handleComplete} />);

  expect(handleComplete).not.toHaveBeenCalled();

  await user.click(screen.getByRole("button", { name: "Complete" }));

  expect(handleComplete).toHaveBeenCalledTimes(1);
  // Guards against passing the click event instead of the id (onClick={handleComplete})
  expect(handleComplete).toHaveBeenCalledWith(testTodo.id);
});

test("Clicking Delete calls handleDelete with the todo id", async () => {
  const user = userEvent.setup();
  const handleDelete = vi.fn();

  render(<TodoItem todo={testTodo} handleDelete={handleDelete} />);

  await user.click(screen.getByRole("button", { name: "Delete" }));

  expect(handleDelete).toHaveBeenCalledTimes(1);
  // Guards against passing the click event instead of the id (onClick={handleDelete})
  expect(handleDelete).toHaveBeenCalledWith(testTodo.id);
});

test("Highlights the card that is being edited", () => {
  const { container } = render(<TodoItem todo={testTodo} isEditing />);

  expect(container.firstChild).toHaveClass("ring-2");
});
