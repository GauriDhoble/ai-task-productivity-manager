import { DEFAULT_TASK_CATEGORIES } from "../constants/categories";

export default function TaskFilters({ search, onSearch, filters, onChange, categories = [] }) {
  const categoryNames = [
    ...new Set([
      ...DEFAULT_TASK_CATEGORIES,
      ...categories.map(({ name }) => name),
    ]),
  ];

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
      <details className="category-select">
        <summary className="category-select-trigger" aria-label="Filter tasks by category">
          <span>Category: {filters.category || "All"}</span>
          <span className="category-select-arrow" aria-hidden="true">▾</span>
        </summary>
        <div className="category-menu" role="listbox" aria-label="Categories">
          <button
            type="button"
            className="category-option"
            role="option"
            aria-selected={!filters.category}
            onClick={(event) => {
              onChange("category", "");
              event.currentTarget.closest("details").open = false;
            }}
          >
            <span className="category-folder" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7.5h7l2 2H21v9.5H3z" />
                <path d="M3 7.5V5h7l2 2" />
              </svg>
            </span>
            All categories
          </button>
          {categoryNames.map((category) => (
            <button
              type="button"
              className="category-option"
              role="option"
              aria-selected={filters.category === category}
              key={category}
              onClick={(event) => {
                onChange("category", category);
                event.currentTarget.closest("details").open = false;
              }}
            >
              <span className="category-folder" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 7.5h7l2 2H21v9.5H3z" />
                  <path d="M3 7.5V5h7l2 2" />
                </svg>
              </span>
              {category}
            </button>
          ))}
        </div>
      </details>
      <select className="input" aria-label="Sort" value={filters.sort} onChange={(e) => onChange("sort", e.target.value)}>
        <option value="newest">Sort: Newest</option>
        <option value="oldest">Oldest</option>
        <option value="deadline">Deadline</option>
        <option value="title">Title A-Z</option>
      </select>
    </div>
  );
}