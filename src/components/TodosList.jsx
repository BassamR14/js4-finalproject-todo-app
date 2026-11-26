import TodoItem from "./TodoItem";

export default function TodosList({
  todos,
  handleComplete,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          handleComplete={handleComplete}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
}
