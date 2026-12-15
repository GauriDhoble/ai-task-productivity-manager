import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getStats, getTasks } from "../services/taskService";
import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";
import TaskTable from "../components/TaskTable";
import TaskForm from "../components/TaskForm";
import AiSuggestions from "../components/AiSuggestions";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

// AI ke liye sabse zaroori pending task chuno
const pickAiTask = (list) =>
  list.find((t) => t.status !== "done" && t.priority === "high") ||
  list.find((t) => t.status !== "done");

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const [s, t] = await Promise.all([getStats(), getTasks({ limit: 5, sort: "newest" })]);
      setStats(s.data);
      setTasks(t.data.tasks);
    } catch {
      setError("Could not load your dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{greeting()}, {user.name}</h1>
          <p className="muted">Here is how your tasks are going</p>
        </div>
        <button className="btn-primary btn-auto" onClick={() => setShowForm(true)}>+ New task</button>
      </div>

      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && stats && (
        <>
          <div className="stats-grid">
            <StatCard label="Total" value={stats.total} color="#1B1B2F" />
            <StatCard label="Completed" value={stats.done} color="#0F766E" />
            <StatCard label="In progress" value={stats.inProgress} color="#4F46E5" />
            <StatCard label="Overdue" value={stats.overdue} color="#B91C1C" />
          </div>

          <ProgressBar value={stats.progress} />

          <div className="section-head">
            <h2>Recent tasks</h2>
            <Link to="/tasks">View all</Link>
          </div>

          <div className="dash-grid">
            <div className="dash-main">
              {tasks.length === 0 ? (
                <EmptyState
                  title="No tasks yet"
                  message="Create your first task to get started."
                  actionLabel="+ New task"
                  onAction={() => setShowForm(true)}
                />
              ) : (
                <TaskTable tasks={tasks} />
              )}
            </div>
            <AiSuggestions task={pickAiTask(tasks)} onApplied={load} />
          </div>
        </>
      )}

      {showForm && (
        <TaskForm
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            load();
          }}
        />
      )}
    </>
  );
}