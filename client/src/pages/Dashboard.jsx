import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getStats, getTasks, getCategories } from "../services/taskService";
import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";
import TaskTable from "../components/TaskTable";
import TaskFilters from "../components/TaskFilters";
import TaskForm from "../components/TaskForm";
import AiSuggestions from "../components/AiSuggestions";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import { TableSkeleton } from "../components/Skeleton";

const DEFAULT_FILTERS = { status: "", priority: "", category: "", sort: "newest" };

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
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");

  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoriesError, setCategoriesError] = useState("");
  const [tasksLoading, setTasksLoading] = useState(true);
  const [tasksError, setTasksError] = useState("");

  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [showForm, setShowForm] = useState(false);

  // search ko thoda ruk ke bhejo, har key par API call na ho
  useEffect(() => {
    const id = setTimeout(() => setDebounced(search), 400);
    return () => clearTimeout(id);
  }, [search]);

  const loadStats = useCallback(async () => {
    try {
      setStatsLoading(true);
      setStatsError("");
      const res = await getStats();
      setStats(res.data);
    } catch {
      setStatsError("Could not load your dashboard.");
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const res = await getCategories();
      setCategories(res.data.categories);
      setCategoriesError("");
    } catch {
      setCategoriesError("Could not load category options.");
    }
  }, []);

  const loadTasks = useCallback(async () => {
    try {
      setTasksLoading(true);
      setTasksError("");
      const params = { limit: 5, search: debounced, ...filters };
      Object.keys(params).forEach((k) => params[k] === "" && delete params[k]);
      const res = await getTasks(params);
      setTasks(res.data.tasks);
    } catch {
      setTasksError("Could not load tasks.");
    } finally {
      setTasksLoading(false);
    }
  }, [debounced, filters]);

  useEffect(() => { loadStats(); loadCategories(); }, [loadStats, loadCategories]);
  useEffect(() => { loadTasks(); }, [loadTasks]);

  const refreshAll = () => {
    loadStats();
    loadCategories();
    loadTasks();
  };

  const handleFilter = (key, value) => setFilters({ ...filters, [key]: value });

  const hasFilters = debounced || Object.entries(filters).some(([k, v]) => k !== "sort" && v);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{greeting()}, {user.name}</h1>
          <p className="muted">Here is how your tasks are going</p>
        </div>
        <button className="btn-primary btn-auto" onClick={() => setShowForm(true)}>+ New task</button>
      </div>

      {statsLoading && <Loader />}
      {!statsLoading && statsError && <ErrorMessage message={statsError} onRetry={refreshAll} />}

      {!statsLoading && !statsError && stats && (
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

          <TaskFilters
            search={search}
            onSearch={setSearch}
            filters={filters}
            onChange={handleFilter}
            categories={categories}
          />
          {categoriesError && <p className="error-text">{categoriesError}</p>}

          <div className="dash-grid">
            <div className="dash-main">
             
              {!tasksLoading && tasksError && <ErrorMessage message={tasksError} onRetry={loadTasks} />}
              {!tasksLoading && !tasksError && tasks.length === 0 && (
                <EmptyState 
                  title={hasFilters ? "No matching tasks" : "No tasks yet"}
                  message={hasFilters ? "Try changing your search or filters." : "Create your first task to get started."}
                  actionLabel={hasFilters ? undefined : "+ New task"}
                  onAction={() => setShowForm(true)}
                />
              )}
              {!tasksLoading && !tasksError && tasks.length > 0 && <TaskTable tasks={tasks} />}
            </div>
            <AiSuggestions task={pickAiTask(tasks)} onApplied={refreshAll} />
          </div>
        </>
      )}

      {showForm && (
        <TaskForm
          onClose={() => setShowForm(false)}
          onSaved={() => {
            setShowForm(false);
            refreshAll();
          }}
        />
      )}
    </>
  );
}