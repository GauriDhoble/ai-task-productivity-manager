import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTask } from "../services/taskService";
import { formatFullDate, isOverdue } from "../utils/formatDate";
import ErrorMessage from "../components/ErrorMessage";
import { DetailSkeleton } from "../components/Skeleton";

const STATUS = { todo: "To do", "in-progress": "In progress", done: "Done" };
const PRIORITY = { low: "Low", medium: "Medium", high: "High" };

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getTask(id);
      setTask(res.data);
    } catch (err) {
      setError(
        err.response?.status === 404
          ? "Task not found."
          : "Could not load this task.",
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <DetailSkeleton />;
  if (error) {
    return (
      <>
        <Link to="/tasks">‹ Back to tasks</Link>
        <ErrorMessage message={error} onRetry={load} />
      </>
    );
  }

  const steps = task.subtasks || [];
  const doneCount = steps.filter((s) => s.done).length;
  const percent = steps.length
    ? Math.round((doneCount / steps.length) * 100)
    : 0;

  return (
    <>
      <div className="back-row">
        <button type="button" className="back-btn" onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/tasks"))}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Back
        </button>
        <div className="breadcrumb">
          <Link to="/tasks">All tasks</Link> / {task.title}
        </div>
      </div>
      <div className="detail-head">
        <h1>{task.title}</h1>
        <span className={`badge badge-${task.priority}`}>
          {PRIORITY[task.priority]}
        </span>
        <span className="badge badge-status">{STATUS[task.status]}</span>
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <div className="detail-card">
            <div className="detail-label">DESCRIPTION</div>
            <p className="detail-text">
              {task.description || "No description added."}
            </p>
          </div>

          <div className="detail-card">
            <div className="progress-head">
              <span>Steps</span>
              <span>
                {doneCount} of {steps.length} done
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${percent}%`, background: "#0F766E" }}
              />
            </div>
            {steps.length === 0 && (
              <p className="muted">No steps have been added to this task.</p>
            )}
            {steps.map((s, i) => (
              <div className="step-item" key={s._id || i}>
                <span className={`step-checkbox${s.done ? " checked" : ""}`} aria-hidden="true">
                  {s.done ? "✓" : ""}
                </span>
                <span className={s.done ? "done-text" : ""}>{s.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-side">
          <div className="detail-card">
            <div className="detail-label">DETAILS</div>
            <div className="detail-meta">
              <span>Category</span>
              <b>{task.category}</b>
            </div>
            <div className="detail-meta">
              <span>Deadline</span>
              <b className={isOverdue(task) ? "overdue" : ""}>
                {formatFullDate(task.deadline)}
                {isOverdue(task) ? " (overdue)" : ""}
              </b>
            </div>
            <div className="detail-meta">
              <span>Created</span>
              <b>{formatFullDate(task.createdAt)}</b>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
