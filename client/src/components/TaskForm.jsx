import { useState } from "react";
import { createTask, updateTask } from "../services/taskService";
import { getBreakdown, getDescription } from "../services/aiService";
import { toInputDate } from "../utils/formatDate";

export default function TaskForm({ task, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || "medium",
    status: task?.status || "todo",
    category: task?.category || "General",
    deadline: toInputDate(task?.deadline),
  });
  const [subtasks, setSubtasks] = useState(task?.subtasks || []);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [aiLoading, setAiLoading] = useState("");
  const [aiError, setAiError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const runAi = async (kind) => {
    if (!form.title.trim()) {
      setAiError("Write a title first, then ask AI.");
      return;
    }
    setAiError("");
    setAiLoading(kind);
    try {
      if (kind === "description") {
        const res = await getDescription({
          title: form.title,
          category: form.category,
          priority: form.priority,
        });
        setForm((f) => ({ ...f, description: res.data.description }));
      } else {
        const res = await getBreakdown({ title: form.title, description: form.description });
        const steps = res.data.steps.map((title) => ({ title, done: false }));
        setSubtasks((current) => [...current, ...steps]);
      }
    } catch (err) {
      setAiError(err.response?.data?.message || "AI service is unavailable. Please try again.");
    } finally {
      setAiLoading("");
    }
  };

  const toggleSubtask = (i) =>
    setSubtasks(subtasks.map((s, idx) => (idx === i ? { ...s, done: !s.done } : s)));
  const removeSubtask = (i) => setSubtasks(subtasks.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setSaving(true);
      const payload = {
        ...form,
        deadline: form.deadline || null,
        subtasks: subtasks.map(({ title, done }) => ({ title, done })),
      };
      if (task) await updateTask(task._id, payload);
      else await createTask(payload);
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save task");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2>{task ? "Edit task" : "New task"}</h2>

        <label>Title
          <input className="input" name="title" value={form.title} onChange={handleChange} required maxLength={120} />
        </label>

        <label>Description
          <textarea className="input" name="description" rows={3} value={form.description} onChange={handleChange} />
        </label>

        <div className="ai-actions">
          <button type="button" className="btn-outline btn-auto" onClick={() => runAi("description")} disabled={!!aiLoading}>
            {aiLoading === "description" ? "AI is writing..." : "✦ Generate description"}
          </button>
          <button type="button" className="btn-outline btn-auto" onClick={() => runAi("steps")} disabled={!!aiLoading}>
            {aiLoading === "steps" ? "AI is thinking..." : "✦ Suggest steps"}
          </button>
        </div>
        {aiError && <p className="error-text">{aiError}</p>}

        {subtasks.length > 0 && (
          <div className="subtask-box">
            <div className="subtask-title">Steps ({subtasks.filter((s) => s.done).length}/{subtasks.length} done)</div>
            {subtasks.map((s, i) => (
              <div className="subtask-row" key={i}>
                <label className="subtask-check">
                  <input type="checkbox" checked={s.done} onChange={() => toggleSubtask(i)} />
                  <span className={s.done ? "done-text" : ""}>{s.title}</span>
                </label>
                <button type="button" className="link-btn danger" onClick={() => removeSubtask(i)} aria-label="Remove step">✕</button>
              </div>
            ))}
          </div>
        )}

        <div className="form-row">
          <label>Priority
            <select className="input" name="priority" value={form.priority} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label>Status
            <select className="input" name="status" value={form.status} onChange={handleChange}>
              <option value="todo">To do</option>
              <option value="in-progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>Category
            <input className="input" name="category" value={form.category} onChange={handleChange} />
          </label>
          <label>Deadline
            <input className="input" type="date" name="deadline" value={form.deadline} onChange={handleChange} />
          </label>
        </div>

        {error && <p className="error-text">{error}</p>}

        <div className="modal-actions">
          <button type="button" className="btn-outline btn-auto" onClick={onClose}>Cancel</button>
          <button className="btn-primary btn-auto" disabled={saving}>
            {saving ? "Saving..." : "Save task"}
          </button>
        </div>
      </form>
    </div>
  );
}