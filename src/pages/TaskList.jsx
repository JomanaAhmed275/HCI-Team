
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

// Make status values consistent (API may return "pending", "in-progress", ...)
const normalizeStatus = (value = "") => {
  const v = String(value).toLowerCase().trim().replace(/[\s_]+/g, "-");

  if (v === "completed" || v === "complete" || v === "done") return "Completed";
  if (v === "in-progress" || v === "inprogress") return "In Progress";

  return "To Do";
};

// Make priority values consistent (API may return "high", "HIGH", ...)
const normalizePriority = (value = "") => {
  const v = String(value).toLowerCase().trim();

  if (v === "high") return "High";
  if (v === "low") return "Low";

  return "Medium";
};

const normalizeTask = (task) => ({
  ...task,
  id: task.id ?? task.taskId,
  title: task.taskTitle ?? task.title ?? "",
  description: task.description ?? "",
  courseId: task.courseId ?? "",
  status: normalizeStatus(task.status),
  priority: normalizePriority(task.priority),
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
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [sortBy, setSortBy] = useState("none");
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

  // Search + filters (combined) + sorting
  const filteredTasks = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    const result = tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchValue);

      const matchesStatus =
        statusFilter === "all" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "all" || task.priority === priorityFilter;

      const matchesCourse =
        courseFilter === "all" ||
        String(task.courseId) === String(courseFilter);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesCourse
      );
    });

    const dueTime = (task) => {
      const time = new Date(task.deadline).getTime();
      return Number.isNaN(time) ? null : time;
    };

    // Tasks without a valid due date always go last
    const compareDue = (a, b, direction = 1) => {
      const first = dueTime(a);
      const second = dueTime(b);

      if (first === null && second === null) return 0;
      if (first === null) return 1;
      if (second === null) return -1;

      return (first - second) * direction;
    };

    const priorityRank = (task) => {
      const index = PRIORITIES.indexOf(task.priority);
      return index === -1 ? PRIORITIES.length : index;
    };

    if (sortBy === "dueAsc") {
      result.sort((a, b) => compareDue(a, b, 1));
    } else if (sortBy === "dueDesc") {
      result.sort((a, b) => compareDue(a, b, -1));
    } else if (sortBy === "priorityHigh") {
      result.sort(
        (a, b) =>
          priorityRank(a) - priorityRank(b) || compareDue(a, b, 1)
      );
    } else if (sortBy === "priorityLow") {
      result.sort(
        (a, b) =>
          priorityRank(b) - priorityRank(a) || compareDue(a, b, 1)
      );
    }

    return result;
  }, [tasks, search, statusFilter, priorityFilter, courseFilter, sortBy]);

  const hasActiveFilters =
    search.trim() !== "" ||
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    courseFilter !== "all" ||
    sortBy !== "none";

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setCourseFilter("all");
    setSortBy("none");
  };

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
          placeholder="Search tasks by title..."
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

        <select
          className="field"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="all">All priorities</option>

          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>

        <select
          className="field"
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          <option value="all">All courses</option>

          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.courseTitle ?? course.name ?? "Course"}
            </option>
          ))}
        </select>

        <select
          className="field"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="none">Sort by</option>
          <option value="dueAsc">Due date: earliest first</option>
          <option value="dueDesc">Due date: latest first</option>
          <option value="priorityHigh">Priority: high → low</option>
          <option value="priorityLow">Priority: low → high</option>
        </select>

      </div>

      {!loading && !error && (
        <div className="task-results-bar">
          <span>
            Showing {filteredTasks.length} of {tasks.length} tasks
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              className="reset-filters-btn"
              onClick={resetFilters}
            >
              Reset filters
            </button>
          )}
        </div>
      )}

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

          {hasActiveFilters && (
            <button
              type="button"
              className="create-task-btn"
              onClick={resetFilters}
            >
              Reset filters
            </button>
          )}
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
