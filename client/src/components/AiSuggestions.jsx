import { useState } from "react";
import { getBreakdown } from "../services/aiService";
import { updateTask } from "../services/taskService";

export default function AiSuggestions({ task, onApplied }) {
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!task) {
    return (
      <div className="ai-panel">
        <div className="ai-title">AI suggestions</div>
        <p className="muted">Add a task and AI will help you plan it.</p>
      </div>
    );
  }

  const suggest = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getBreakdown({ title: task.title, description: task.description });
      setSteps(res.data.steps);
    } catch (err) {
      setError(err.response?.data?.message || "AI service is unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const apply = async () => {
    try {
      setSaving(true);
      setError("");
      const added = steps.map((title) => ({ title, done: false }));
      await updateTask(task._id, { subtasks: [...(task.subtasks || []), ...added] });
      setSteps([]);
      onApplied();
    } catch {
      setError("Could not save the steps. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="ai-panel">
      <div className="ai-title">✦ AI suggestions</div>
      <p className="muted">Break <strong>"{task.title}"</strong> into steps?</p>

      {loading && (
        <div className="skeleton-list" aria-label="Loading">
          <div className="skeleton" /><div className="skeleton short" /><div className="skeleton" />
        </div>
      )}

      {!loading && steps.length > 0 && (
        <ol className="ai-steps">
          {steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      )}

      {error && (
        <p className="error-text">{error}</p>
      )}

      {steps.length === 0 ? (
        <button className="btn-primary" onClick={suggest} disabled={loading}>
          {loading ? "AI is thinking..." : error ? "Retry" : "Suggest steps"}
        </button>
      ) : (
        <button className="btn-primary" onClick={apply} disabled={saving}>
          {saving ? "Saving..." : "Add as subtasks"}
        </button>
      )}
    </div>
  );
}