export default function TodoToolBar({
  query,
  onQueryChange,
  status,
  onStatusChange,
  sort,
  onSortChange,
}) {
  return (
    <div className="mb-4 flex gap-4 flex-wrap">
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

      <label className="flex w-full max-w-sm items-center gap-2 text-sm font-medium text-foreground">
        Show:
        <select
          name="filter"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="min-w-0 flex-1 rounded border border-accent bg-surface px-3 py-2 text-base font-normal placeholder:text-muted focus:border-accent-strong focus:outline-hidden focus:ring-2 focus:ring-accent/40">
          <option value="all">All Todos</option>
          <option value="incomplete">Incomplete Todos</option>
          <option value="completed"> Completed Todos </option>
        </select>
      </label>

      <label className="flex w-full max-w-sm items-center gap-2 text-sm font-medium text-foreground">
        Sort By:
        <select
          name="sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="min-w-0 flex-1 rounded border border-accent bg-surface px-3 py-2 text-base font-normal focus:border-accent-strong focus:outline-hidden focus:ring-2 focus:ring-accent/40">
          <option value="default">Default</option>
          <option value="incomplete">Incomplete First</option>
          <option value="completed">Completed First</option>
        </select>
      </label>
    </div>
  );
}
