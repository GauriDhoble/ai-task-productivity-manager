import { Link } from "react-router-dom";
import { formatDate, isOverdue } from "../utils/formatDate";

const STATUS = { todo: "To do", "in-progress": "In progress", done: "Done" };
const PRIORITY = { low: "Low", medium: "Medium", high: "High" };

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function TaskTable({ tasks, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Deadline</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t._id}>
              <td className="strong" data-label="Title">
                <Link to={`/tasks/${t._id}`} className="title-link">{t.title}</Link>
                {t.subtasks?.length > 0 && (
                  <div className="muted small">
                    {t.subtasks.filter((s) => s.done).length}/{t.subtasks.length} steps done
                  </div>
                )}
              </td>
              <td data-label="Category">{t.category}</td>
              <td data-label="Priority">
                <span className={`badge badge-${t.priority}`}>{PRIORITY[t.priority]}</span>
              </td>
              <td data-label="Status">{STATUS[t.status]}</td>
              <td data-label="Deadline" className={isOverdue(t) ? "overdue" : ""}>{formatDate(t.deadline)}</td>
              <td data-label="Actions">
                <div className="row-actions">
                  <Link
                    to={`/tasks/${t._id}`}
                    className="icon-btn"
                    aria-label={`View ${t.title}`}
                    title="View task"
                  >
                    <EyeIcon />
                  </Link>
                  {onEdit && (
                    <button className="link-btn" onClick={() => onEdit(t)}>Edit</button>
                  )}
                  {onDelete && (
                    <button className="link-btn danger" onClick={() => onDelete(t)}>Delete</button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}