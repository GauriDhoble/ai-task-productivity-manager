import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTask, updateTask, deleteTask } from "../services/taskService";
import { getBreakdown } from "../services/aiService";
import { formatFullDate, isOverdue } from "../utils/formatDate";
import TaskForm from "../components/TaskForm";
import ConfirmModal from "../components/ConfirmModal";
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
  const [actionError, setActionError] = useState("");
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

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

  const saveSubtasks = async (subtasks) => {
    try {
      setActionError("");
      const clean = subtasks.map(({ title, done }) => ({ title, done }));
      const res = await updateTask(id, { subtasks: clean });
      setTask(res.data);
    } catch {
      setActionError("Could not update steps. Please try again.");
    }
  };

  const toggleStep = (i) =>
    saveSubtasks(
      task.subtasks.map((s, idx) => (idx === i ? { ...s, done: !s.done } : s)),
    );

  const suggestMore = async () => {
    try {
      setAiLoading(true);
      setAiError("");
      const res = await getBreakdown({
        title: task.title,
        description: task.description,
      });
      const have = new Set(task.subtasks.map((s) => s.title.toLowerCase()));
      const fresh = res.data.steps.filter((s) => !have.has(s.toLowerCase()));
      if (fresh.length === 0) {
        setAiError("No new steps to add. This task is already well planned.");
        return;
      }
      await saveSubtasks([
        ...task.subtasks,
        ...fresh.map((title) => ({ title, done: false })),
      ]);
    } catch (err) {
      setAiError(
        err.response?.data?.message ||
          "AI service is unavailable. Please try again.",
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteTask(id);
      navigate("/tasks");
    } catch {
      setActionError("Could not delete the task.");
      setConfirmDelete(false);
      setDeleting(false);
    }
  };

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
        <div className="detail-actions">
          <button
            className="btn-outline btn-auto"
            onClick={() => setEditing(true)}
          >
            Edit
          </button>
          <button
            className="btn-outline btn-auto danger-outline"
            onClick={() => setConfirmDelete(true)}
          >
            Delete
          </button>
        </div>
      </div>

      {actionError && <p className="error-text">{actionError}</p>}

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
              <p className="muted">No steps yet. Ask AI to suggest some.</p>
            )}
            {steps.map((s, i) => (
              <label className="step-item" key={s._id || i}>
                <input
                  type="checkbox"
                  checked={s.done}
                  onChange={() => toggleStep(i)}
                />
                <span className={s.done ? "done-text" : ""}>{s.title}</span>
              </label>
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

          <div className="ai-panel">
            <div className="ai-title">✦ AI assistant</div>
            <p className="muted">Need more steps for this task?</p>
            {aiLoading && (
              <div className="skeleton-list">
                <div className="skeleton" />
                <div className="skeleton short" />
              </div>
            )}
            {aiError && <p className="error-text">{aiError}</p>}
            <button
              className="btn-primary"
              onClick={suggestMore}
              disabled={aiLoading}
            >
              {aiLoading
                ? "AI is thinking..."
                : aiError
                  ? "Try again"
                  : "Suggest more steps"}
            </button>
          </div>
        </div>
      </div>

      {editing && (
        <TaskForm
          task={task}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            load();
          }}
        />
      )}

      {confirmDelete && (
        <ConfirmModal
          title="Delete task?"
          message={`"${task.title}" will be permanently deleted.`}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(false)}
        />
      )}
    </>
  );
}
