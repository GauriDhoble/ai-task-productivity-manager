export default function TaskFilters({ search, onSearch, filters, onChange }) {
  return (
    <div className="filters">
      <input
        className="input grow"
        aria-label="Search tasks"
        placeholder="Search by title"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select className="input" aria-label="Status" value={filters.status} onChange={(e) => onChange("status", e.target.value)}>
        <option value="">Status: All</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
      <select className="input" aria-label="Priority" value={filters.priority} onChange={(e) => onChange("priority", e.target.value)}>
        <option value="">Priority: All</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <input
        className="input"
        aria-label="Category"
        placeholder="Category"
        value={filters.category}
        onChange={(e) => onChange("category", e.target.value)}
      />
      <select className="input" aria-label="Sort" value={filters.sort} onChange={(e) => onChange("sort", e.target.value)}>
        <option value="newest">Sort: Newest</option>
        <option value="oldest">Oldest</option>
        <option value="deadline">Deadline</option>
        <option value="title">Title A-Z</option>
      </select>
    </div>
  );
}