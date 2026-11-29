export default function TodoToolBar({ query, onQueryChange }) {
  return (
    <div className="mb-4">
      <label className="flex w-full max-w-sm items-center gap-2 text-sm font-medium text-foreground">
        Search:
        <input
          type="text"
          value={query}
          name="search"
          placeholder="Title"
          maxLength={200}
          onChange={(e) => onQueryChange(e.target.value)}
          className="min-w-0 flex-1 rounded border border-accent bg-surface px-3 py-2 text-base font-normal placeholder:text-muted focus:border-accent-strong focus:outline-hidden focus:ring-2 focus:ring-accent/40"
        />
      </label>
    </div>
  );
}
