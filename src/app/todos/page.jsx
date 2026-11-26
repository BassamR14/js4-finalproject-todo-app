import TodosView from "@/components/TodosView";
import { getTodos } from "@/dao/todosDao";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Header from "@/components/Header";

export default async function TodosPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  const userTodos = await getTodos(user.id);

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <TodosView initialTodos={userTodos} />
    </main>
  );
}
