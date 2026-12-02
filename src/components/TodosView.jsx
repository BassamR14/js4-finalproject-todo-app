"use client";

import { useState } from "react";
import TodosList from "./TodosList";
import TodoForm from "./TodoForm";
import { searchTodos, filterByStatus, sortByStatus } from "@/lib/todoFilters";
import TodoToolBar from "./TodoToolBar";

export default function TodosView({ initialTodos }) {
  const [todos, setTodos] = useState(initialTodos);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("all");
  const [editingId, setEditingId] = useState(null);

  async function handleComplete(id) {
    setError("");

    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: true }),
      });

      if (!res.ok) {
        setError((await res.json()).message);
        return;
      }

      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, completed: true } : todo,
        ),
      );
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again.");
    }
  }

  async function handleDelete(id) {
    setError("");
    if (id === editingId) setEditingId(null);

    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        setError((await res.json()).message);
        return;
      }

      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again.");
    }
  }

  const editingTodo = todos.find((todo) => todo.id === editingId) ?? null;

  function handleEdit(id) {
    setError("");
    setEditingId(id);
  }

  async function updateTodo(id, changes) {
    setError("");

    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      });

      if (!res.ok) {
        setError((await res.json()).message);
        return false;
      }

      const updated = await res.json();

      setTodos((prev) => prev.map((todo) => (todo.id === id ? updated : todo)));
      setEditingId(null);
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again.");
      return false;
    }
  }

  async function createTodo(formData) {
    setError("");

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        setError((await res.json()).message);
        return false;
      }

      const data = await res.json();

      setTodos((prev) => [...prev, data]);
      return true;
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again.");
      return false;
    }
  }

  const visibleTodos = sortByStatus(
    filterByStatus(searchTodos(todos, query), status),
    sort,
  );

  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <div className="w-full md:w-1/4 p-6 flex flex-col gap-6 md:sticky md:top-0  md:self-start">
        <section></section>
        <section>
          <TodoForm
            key={editingId ?? "new"}
            todo={editingTodo}
            onSubmit={
              editingTodo
                ? (data) => updateTodo(editingTodo.id, data)
                : createTodo
            }
            onCancel={() => setEditingId(null)}
          />
          {error && <p role="alert">{error}</p>}
        </section>
      </div>
      <div className="w-full md:w-3/4 p-6 overflow-y-auto">
        {todos.length === 0 ? (
          <div className="flex items-center justify-center h-full min-h-[60vh]">
            <p className="text-3xl font-semibold text-muted text-center">
              Start Adding Things To Do!
            </p>
          </div>
        ) : (
          <div>
            <TodoToolBar
              query={query}
              onQueryChange={setQuery}
              status={status}
              onStatusChange={setStatus}
              sort={sort}
              onSortChange={setSort}
            />
            {visibleTodos.length === 0 ? (
              <p className="text-center text-muted">
                No todos match what you are looking for.
              </p>
            ) : (
              <TodosList
                todos={visibleTodos}
                editingId={editingId}
                handleComplete={handleComplete}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
