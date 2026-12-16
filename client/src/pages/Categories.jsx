import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../services/taskService";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data.categories))
      .catch(() => setError("Could not load categories. Please try again later."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Categories</h1>
          <p className="muted">Organize tasks by category</p>
        </div>
      </div>

      {loading ? (
        <p className="muted">Loading categories...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : categories.length === 0 ? (
        <div className="state-box dashed">
          <h3>No categories yet</h3>
          <p className="muted">Create a task and enter a category to see it here.</p>
        </div>
      ) : (
        <div className="categories-grid">
          {categories.map(({ name, count }) => (
            <Link className="category-card" to={`/tasks?category=${encodeURIComponent(name)}&applyCategory=1`} key={name}>
              <span className="category-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 7.5h7l2 2H21v9.5H3z" />
                  <path d="M3 7.5V5h7l2 2" />
                </svg>
              </span>
              <span>
                <strong>{name}</strong>
                <small>{count} {count === 1 ? "task" : "tasks"}</small>
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
