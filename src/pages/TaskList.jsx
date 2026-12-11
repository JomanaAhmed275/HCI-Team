
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getTasks,
  getCourses,
  deleteTask,
} from "../services/api";
import "../styles/tasks.css";

export const STATUSES = ["To Do", "In Progress", "Completed"];
export const PRIORITIES = ["High", "Medium", "Low"];

const normalizeTask = (task) => ({
  ...task,
  id: task.id ?? task.taskId,
  title: task.taskTitle ?? task.title ?? "",
  description: task.description ?? "",
  courseId: task.courseId ?? "",
  status: task.status ?? "To Do",
  priority: task.priority ?? "Medium",
  deadline: task.deadline ?? task.dueDate ?? "",
});

const formatDate = (value) => {
  if (!value) return "Not set";

  const date = new Date(value);

  if (isNaN(date.getTime())) return "Not set";

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function TaskList() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [tasksData, coursesData] = await Promise.all([
        getTasks(),
        getCourses(),
      ]);

      const validTasks = (
        Array.isArray(tasksData) ? tasksData : []
      )
        .map(normalizeTask)
        .filter((task) => task.title.trim() !== "");

      setTasks(validTasks);
      setCourses(Array.isArray(coursesData) ? coursesData : []);

    } catch (err) {
      console.error("Error loading tasks:", err);
      setError("Unable to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Delete task
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    setDeletingId(id);

    try {
      await deleteTask(id);

      setTasks((prev) =>
        prev.filter((task) => String(task.id) !== String(id))
      );

    } catch (err) {
      console.error("Error deleting task:", err);
      alert("Unable to delete this task. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  // Get course name
  const courseName = (id) => {
    const course = courses.find(
      (c) => String(c.id) === String(id)
    );

    return course?.courseTitle ?? course?.name ?? "Course";
  };

  // Search and filter
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(searchValue) ||
        task.description.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "all" ||
        task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  return (
    <div className="tasks-page">

      {/* Header */}
      <header className="tasks-header">
        <div>
          <span className="tasks-eyebrow">
            STAY ORGANIZED
          </span>

          <h1>
            My Tasks<span>.</span>
          </h1>

          <p>
            Plan your work, manage your deadlines and stay productive.
          </p>
        </div>

        <div className="tasks-total">
          <span>{tasks.length}</span>
          <small>Total Tasks</small>
        </div>
      </header>

      {/* Toolbar */}
      <div className="tasks-toolbar">


        <div className="task-toolbar-actions">

          <button
            className="create-task-btn"
            onClick={() => navigate("/tasks/create")}
          >
            + Create Task
          </button>

          <button
            className="edit-task-btn"
            onClick={() => navigate("/tasks/manage")}
          >
            ✎ Edit Task
          </button>

        </div>

      </div>

      {/* Filters */}
      <div className="task-filters">

        <input
          type="search"
          className="field"
          placeholder="Search your tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="field"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All statuses</option>

          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

      </div>

      {/* Loading */}
      {loading ? (

        <div className="task-empty">
          <div className="loading-spinner"></div>
          <p>Loading your tasks...</p>
        </div>

      ) : error ? (

        <div className="task-empty">
          <h3>Something went wrong</h3>
          <p>{error}</p>

          <button
            className="create-task-btn"
            onClick={loadData}
          >
            Try Again
          </button>
        </div>

      ) : filteredTasks.length === 0 ? (

        <div className="task-empty">
          <div className="empty-icon">✦</div>
          <h3>No tasks found</h3>
          <p>Add a new task or change your search filters.</p>
        </div>

      ) : (

        /* Tasks Cards */
        <div className="tasks-grid">

          {filteredTasks.map((task) => (

            <article className="task-card" key={task.id}>

              <div className="task-card-top">

                <span
                  className={`priority-tag ${
                    task.priority.toLowerCase()
                  }`}
                >
                  {task.priority} Priority
                </span>

                <span
                  className={`status-tag ${
                    task.status === "Completed"
                      ? "completed"
                      : task.status === "In Progress"
                        ? "progress"
                        : "todo"
                  }`}
                >
                  {task.status}
                </span>

              </div>

              <h3>{task.title}</h3>

              <p className="task-desc">
                {task.description || "No description available."}
              </p>

              <div className="task-info">

                <div>
                  <span className="info-icon">▦</span>
                  <span>{courseName(task.courseId)}</span>
                </div>

                <div>
                  <span className="info-icon">◷</span>
                  <span>
                    Deadline: {formatDate(task.deadline)}
                  </span>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="task-card-actions">

                <button
                  className="view-task-btn"
                  onClick={() => navigate(`/tasks/${task.id}`)}
                >
                  View Details →
                </button>

                <button
                  className="delete-task-btn"
                  onClick={() => handleDelete(task.id)}
                  disabled={deletingId === task.id}
                >
                  {deletingId === task.id
                    ? "Deleting..."
                    : "Delete"}
                </button>

              </div>

            </article>

          ))}

        </div>

      )}

    </div>
  );
}

export default TaskList;
