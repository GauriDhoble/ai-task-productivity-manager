import { useState } from "react";
import { createTask, updateTask } from "../services/taskService";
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
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      setSaving(true);
      const payload = { ...form, deadline: form.deadline || null };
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