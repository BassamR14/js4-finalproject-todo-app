export function searchTodos(todos, query) {
  const lowerQuery = query.trim().toLowerCase();

  if (lowerQuery === "") {
    return todos;
  }

  return todos.filter((todo) => todo.title.toLowerCase().includes(lowerQuery));
}

export function filterByStatus(todos, status) {
  if (status === "completed") {
    return todos.filter((todo) => todo.completed);
  }
  if (status === "incomplete") {
    return todos.filter((todo) => !todo.completed);
  }
  return todos;
}

export function sortByStatus(todos, order) {
  const sortedTodos = [...todos];

  if (order === "completed") {
    return sortedTodos.sort(
      (a, b) => Number(b.completed) - Number(a.completed),
    );
  }

  if (order === "incomplete") {
    return sortedTodos.sort(
      (a, b) => Number(a.completed) - Number(b.completed),
    );
  }

  return sortedTodos;
}
