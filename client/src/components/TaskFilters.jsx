import { DEFAULT_TASK_CATEGORIES } from "../constants/categories";
import DropdownSelect from "./DropdownSelect";

export default function TaskFilters({ search, onSearch, filters, onChange, categories = [] }) {
  const categoryNames = [
    ...new Set([
      ...DEFAULT_TASK_CATEGORIES,
      ...categories.map(({ name }) => name),
    ]),
  ];
  const statusOptions = [
    { label: "All", value: "" },
    { label: "To do", value: "todo" },
    { label: "In progress", value: "in-progress" },
    { label: "Done", value: "done" },
  ];
  const priorityOptions = [
    { label: "All", value: "" },
    { label: "High", value: "high" },
    { label: "Medium", value: "medium" },
    { label: "Low", value: "low" },
  ];
  const categoryOptions = [
    { label: "All", value: "" },
    ...categoryNames.map((name) => ({ label: name, value: name })),
  ];
  const sortOptions = [
    { label: "Newest", value: "newest" },
    { label: "Oldest", value: "oldest" },
    { label: "Deadline", value: "deadline" },
    { label: "Title A-Z", value: "title" },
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
      <DropdownSelect label="Status" prefix="Status" options={statusOptions} value={filters.status} onChange={(value) => onChange("status", value)} />
      <DropdownSelect label="Priority" prefix="Priority" options={priorityOptions} value={filters.priority} onChange={(value) => onChange("priority", value)} />
      <DropdownSelect label="Category" prefix="Category" options={categoryOptions} value={filters.category} onChange={(value) => onChange("category", value)} icon="folder" />
      <DropdownSelect label="Sort" prefix="Sort" options={sortOptions} value={filters.sort} onChange={(value) => onChange("sort", value)} />
    </div>
  );
}