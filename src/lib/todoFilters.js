export function searchTodos(todos, query) {
  const lowerQuery = query.trim().toLowerCase();

  if (lowerQuery === "") {
    return todos;
  }

  return todos.filter((todo) => todo.title.toLowerCase().includes(lowerQuery));
}
