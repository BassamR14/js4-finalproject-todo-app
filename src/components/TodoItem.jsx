export default function TodoItem({
  todo,
  isEditing = false,
  handleComplete,
  handleEdit,
  handleDelete,
}) {
  return (
    <div
      className={`flex flex-col h-72 p-5 rounded-xl shadow-md border border-accent/40 transition-colors ${
        todo.completed ? "bg-surface-done" : "bg-surface"
      } ${isEditing ? "ring-2 ring-accent-strong" : ""}`}>
      <h3
        className={`text-xl font-bold text-foreground break-words ${
          todo.completed ? "line-through" : ""
        }`}>
        {todo.title}
      </h3>

      <section className="flex-1 min-h-0 overflow-y-auto mb-3 pr-2">
        <p
          className={`text-muted text-sm whitespace-pre-wrap break-words ${
            todo.completed ? "line-through" : ""
          }`}>
          {todo.description}
        </p>
      </section>

      <section className="flex items-center justify-between gap-2 mt-auto pt-4 border-t border-accent/40">
        {todo.completed ? (
          ""
        ) : (
          <button
            onClick={() => {
              handleComplete(todo.id);
            }}
            className="bg-button text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-button-hover transition-colors cursor-pointer">
            Complete
          </button>
        )}
        <button
          onClick={() => {
            handleEdit(todo.id);
          }}
          className="bg-accent-soft text-foreground px-3 py-2 rounded-lg text-sm hover:bg-accent transition-colors cursor-pointer">
          Edit
        </button>
        <button
          onClick={() => {
            handleDelete(todo.id);
          }}
          className="bg-highlight-soft text-foreground px-3 py-2 rounded-lg text-sm hover:bg-highlight transition-colors cursor-pointer">
          Delete
        </button>
      </section>
    </div>
  );
}
