export default function TodoForm({ todo = null, onSubmit, onCancel }) {
  const isEditing = todo !== null;
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const data = {
      title: formData.get("title"),
      description: formData.get("description"),
      scheduledDate: formData.get("date") || null,
    };

    const success = await onSubmit(data);

    if (success && !isEditing) {
      event.target.reset();
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-surface p-6 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold">
        {isEditing ? "Edit Todo" : "Add Todo"}
      </h2>

      <input
        type="text"
        name="title"
        placeholder="Enter The Title of the todo"
        maxLength={200}
        defaultValue={todo?.title ?? ""}
        autoFocus={isEditing}
        className="bg-background p-3 rounded-lg border border-accent focus:outline-none focus:ring-2 focus:ring-accent-strong placeholder:text-muted"
        required
      />
      <textarea
        name="description"
        placeholder="Enter Description (Optional)"
        maxLength={2000}
        rows={4}
        defaultValue={todo?.description ?? ""}
        className="bg-background p-3 rounded-lg border border-accent focus:outline-none focus:ring-2 focus:ring-accent-strong placeholder:text-muted resize-y"
      />
      <input
        type="date"
        name="date"
        min={isEditing ? undefined : today}
        defaultValue={todo?.scheduledDate ?? ""}
        className="bg-background p-3 rounded-lg border border-accent focus:outline-none focus:ring-2 focus:ring-accent-strong"
      />
      <button
        type="submit"
        className="bg-button text-white p-3 rounded-lg font-semibold hover:bg-button-hover transition-colors cursor-pointer">
        {isEditing ? "Save Changes" : "Add Todo"}
      </button>

      {isEditing && (
        <button
          type="button"
          onClick={onCancel}
          className="bg-accent-soft text-foreground p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
          Cancel
        </button>
      )}
    </form>
  );
}
