export default function TodoForm({ createTodo }) {
  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const data = {
      title: formData.get("title"),
      description: formData.get("description"),
      scheduledDate: formData.get("date") || null,
    };

    const success = await createTodo(data);

    if (success) {
      event.target.reset();
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-surface p-6 rounded-xl shadow-md">
      <input
        type="text"
        name="title"
        placeholder="Enter The Title of the todo"
        maxLength={200}
        className="bg-background p-3 rounded-lg border border-accent focus:outline-none focus:ring-2 focus:ring-accent-strong placeholder:text-muted"
        required
      />
      <textarea
        name="description"
        placeholder="Enter Description (Optional)"
        maxLength={2000}
        rows={4}
        className="bg-background p-3 rounded-lg border border-accent focus:outline-none focus:ring-2 focus:ring-accent-strong placeholder:text-muted resize-y"
      />
      <input
        type="date"
        name="date"
        min={new Date().toISOString().split("T")[0]}
        className="bg-background p-3 rounded-lg border border-accent focus:outline-none focus:ring-2 focus:ring-accent-strong"
      />
      <button
        type="submit"
        className="bg-button text-white p-3 rounded-lg font-semibold hover:bg-button-hover transition-colors cursor-pointer">
        Add Todo
      </button>
    </form>
  );
}
