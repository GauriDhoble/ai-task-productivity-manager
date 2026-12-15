import { formatDate, isOverdue } from "../utils/formatDate";

const STATUS = { todo: "To do", "in-progress": "In progress", done: "Done" };
const PRIORITY = { low: "Low", medium: "Medium", high: "High" };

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
            {onEdit && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t._id}>
              <td className="strong">
                {t.title}
                {t.subtasks?.length > 0 && (
                  <div className="muted small">
                    {t.subtasks.filter((s) => s.done).length}/
                    {t.subtasks.length} steps done
                  </div>
                )}
              </td>{" "}
              <td>{t.category}</td>
              <td>
                <span className={`badge badge-${t.priority}`}>
                  {PRIORITY[t.priority]}
                </span>
              </td>
              <td>{STATUS[t.status]}</td>
              <td className={isOverdue(t) ? "overdue" : ""}>
                {formatDate(t.deadline)}
              </td>
              {onEdit && (
                <td>
                  <button className="link-btn" onClick={() => onEdit(t)}>
                    Edit
                  </button>
                  <button
                    className="link-btn danger"
                    onClick={() => onDelete(t)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
