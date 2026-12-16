import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getTasks, getCategories, deleteTask } from "../services/taskService";
import TaskTable from "../components/TaskTable";
import TaskFilters from "../components/TaskFilters";
import TaskForm from "../components/TaskForm";
import ConfirmModal from "../components/ConfirmModal";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

const DEFAULT_FILTERS = { status: "", priority: "", category: "", sort: "newest" };
const PAGE_SIZE = 5;

export default function Tasks() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("applyCategory") ? searchParams.get("category") || "" : "";
  const [tasks, setTasks] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS, category: initialCategory });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formTask, setFormTask] = useState(undefined); // undefined = closed, null = new, object = edit
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [categories, setCategories] = useState([]);
  const [categoriesError, setCategoriesError] = useState("");

  const loadCategories = useCallback(async () => {
    try {
      const res = await getCategories();
      setCategories(res.data.categories);
      setCategoriesError("");
    } catch {
      setCategoriesError("Could not load category options.");
    }
  }, []);

  // search ko thoda ruk ke bhejo, har key par API call na ho
  useEffect(() => {
    const id = setTimeout(() => {
      setDebounced(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(id);
  }, [search]);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const params = { page, limit: PAGE_SIZE, search: debounced, ...filters };
      Object.keys(params).forEach((k) => params[k] === "" && delete params[k]);
      const res = await getTasks(params);
      setTasks(res.data.tasks);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch {
      setError("Could not load tasks.");
    } finally {
      setLoading(false);
    }
  }, [page, debounced, filters]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handleFilter = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setPage(1);
  };

  const confirmDelete = async () => {
    try {
      setDeleting(true);
      await deleteTask(toDelete._id);
      setToDelete(null);
      loadCategories();
      if (tasks.length === 1 && page > 1) setPage(page - 1);
      else load();
    } catch {
      setError("Could not delete the task.");
      setToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const hasFilters = debounced || Object.entries(filters).some(([k, v]) => k !== "sort" && v);

  return (
    <>
      <div className="page-head">
        <h1>All tasks</h1>
        <button className="btn-primary btn-auto" onClick={() => setFormTask(null)}>+ New task</button>
      </div>

      <TaskFilters search={search} onSearch={setSearch} filters={filters} onChange={handleFilter} categories={categories} />
      {categoriesError && <p className="error-text">{categoriesError}</p>}

      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && tasks.length === 0 && (
        <EmptyState
          title={hasFilters ? "No matching tasks" : "No tasks yet"}
          message={hasFilters ? "Try changing your search or filters." : "Create your first task to get started."}
          actionLabel={hasFilters ? undefined : "+ New task"}
          onAction={() => setFormTask(null)}
        />
      )}

      {!loading && !error && tasks.length > 0 && (
        <>
          <TaskTable tasks={tasks} onEdit={setFormTask} onDelete={setToDelete} />
          <div className="pagination">
            <span className="muted">{total} tasks</span>
            <div>
              <button className="btn-outline btn-auto" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
              <span className="page-num">Page {page} of {pages}</span>
              <button className="btn-outline btn-auto" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
          </div>
        </>
      )}

      {formTask !== undefined && (
        <TaskForm
          task={formTask}
          onClose={() => setFormTask(undefined)}
          onSaved={() => {
            setFormTask(undefined);
            load();
            loadCategories();
          }}
        />
      )}

      {toDelete && (
        <ConfirmModal
          title="Delete task?"
          message={`"${toDelete.title}" will be permanently deleted.`}
          loading={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  );
}