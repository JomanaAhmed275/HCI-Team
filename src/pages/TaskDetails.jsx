
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTaskById, getCourseById, updateTask } from "../services/api";
import NotFound from "./NotFound";
import "../styles/TaskDetails.css";

const statusOptions = [
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const fetchTaskDetails = async () => {
      try {
        setLoading(true);
        setError("");
        setNotFound(false);

        const taskData = await getTaskById(id);
        setTask(taskData);

        if (taskData.courseId) {
          try {
            const courseData = await getCourseById(taskData.courseId);
            setCourse(courseData);
          } catch {
            setCourse(null);
          }
        }
      } catch (error) {
        console.error("Task Details Error:", error);
        if (error?.response?.status === 404) {
          setNotFound(true);
          return;
        }
        setError("Unable to load task details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTaskDetails();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    if (!task || task.status === newStatus || updating) return;

    try {
      setUpdating(true);
      setStatusMessage("");

      const updatedTask = await updateTask(id, {
        status: newStatus,
      });

      setTask((prevTask) => ({
        ...prevTask,
        ...updatedTask,
        status: updatedTask.status || newStatus,
      }));

      setStatusMessage("Task status updated successfully.");
    } catch (error) {
      console.error("Status Update Error:", error);
      setStatusMessage("Unable to update task status. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const getDeadlineInfo = () => {
    if (!task?.deadline) return "No deadline specified";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(`${task.deadline}T00:00:00`);
    if (Number.isNaN(deadline.getTime())) return "Deadline";

    const difference = Math.ceil(
      (deadline - today) / (1000 * 60 * 60 * 24)
    );

    if (task.status === "completed") return "Task completed";

    if (difference < 0) return `${Math.abs(difference)} days overdue`;
    if (difference === 0) return "Due today";
    if (difference <= 3) return `Due in ${difference} days`;

    return `${difference} days remaining`;
  };

  const getStatusLabel = (status) => {
    return (
      statusOptions.find((option) => option.value === status)?.label ||
      status
    );
  };

  if (loading) {
    return (
      <div className="task-details-state">
        <div className="task-details-spinner"></div>
        <p>Loading task details...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <NotFound
        title="Task not found"
        message="This task doesn't exist or may have been deleted."
        backTo="/tasks"
        backLabel="Back to Tasks"
      />
    );
  }

  if (error || !task) {
    return (
      <div className="task-details-state">
        <div className="task-details-state-icon">!</div>
        <h2>Something went wrong</h2>
        <p>{error || "Task not found."}</p>
        <button
          className="task-back-button"
          onClick={() => navigate("/tasks")}
        >
          Back to Tasks
        </button>
      </div>
    );
  }

  const currentStatusIndex = statusOptions.findIndex(
    (option) => option.value === task.status
  );

  const priority = (task.priority || "Not specified").toLowerCase();
  const deadlineInfo = getDeadlineInfo();

  return (
    <div className="task-details-page">
      <div className="task-details-header">
        <button
          className="task-back-link"
          onClick={() => navigate("/tasks")}
        >
          <span>←</span> Back to Tasks
        </button>

        <div className="task-details-heading">
          <div>
            <p className="task-details-eyebrow">TASK OVERVIEW</p>
            <h1>Task Details</h1>
            <p className="task-details-subtitle">
              View your task information and track your progress.
            </p>
          </div>

          <span className={`task-status-badge ${task.status}`}>
            {getStatusLabel(task.status)}
          </span>
        </div>
      </div>

      <div className="task-details-layout">
        <main className="task-details-main">
          <section className="task-details-card task-main-info">
            <div className="task-title-row">
              <div>
                <span className="task-section-label">TASK TITLE</span>
                <h2>{task.taskTitle}</h2>
              </div>

              <span className={`task-priority-badge ${priority}`}>
                {priority}
              </span>
            </div>

            <div className="task-description-block">
              <h3>About this task</h3>
              <p>
                {task.description || "No description available for this task."}
              </p>
            </div>
          </section>

          <section className="task-details-card">
            <div className="task-card-heading">
              <div>
                <span className="task-section-label">PROGRESS</span>
                <h3>Task Status</h3>
              </div>
              <span className={`task-status-badge ${task.status}`}>
                {getStatusLabel(task.status)}
              </span>
            </div>

            <p className="task-status-hint">
              Update your task status as you make progress.
            </p>

            <div className="task-status-timeline">
              {statusOptions.map((option, index) => (
                <div
                  key={option.value}
                  className={`task-timeline-step ${
                    index <= currentStatusIndex ? "reached" : ""
                  } ${task.status === option.value ? "active" : ""}`}
                >
                  <div className="task-timeline-marker">
                    {index < currentStatusIndex ? "✓" : index + 1}
                  </div>
                  <span>{option.label}</span>
                </div>
              ))}
            </div>

            <div className="task-status-actions">
              {statusOptions.map((option) => (
                <button
                  key={option.value}
                  className={`task-status-button ${
                    task.status === option.value ? "selected" : ""
                  }`}
                  onClick={() => handleStatusChange(option.value)}
                  disabled={updating || task.status === option.value}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {updating && (
              <p className="task-update-message">Updating status...</p>
            )}

            {statusMessage && (
              <p
                className={`task-update-message ${
                  statusMessage.includes("Unable") ? "error" : "success"
                }`}
              >
                {statusMessage}
              </p>
            )}
          </section>

          <section className="task-details-card">
            <div className="task-card-heading">
              <div>
                <span className="task-section-label">COURSE</span>
                <h3>Related Course</h3>
              </div>
<span className="task-course-icon">
  <i className="bi bi-laptop"></i>
</span>            </div>

            {course ? (
              <>
                <div className="task-related-course">
                <div className="task-course-image">
  {course.image ? (
    <img src={course.image} alt={course.courseTitle} />
  ) : (
   <i className="bi bi-book-half"></i>
  )}
</div>

                  <div className="task-course-info">
                    <h4>{course.courseTitle}</h4>
                    <p>{course.code || "Course code not available"}</p>
                  </div>
                </div>

                <div className="task-course-extra">
                  <div>
                    <span>Instructor</span>
                    <strong>{course.instructor || "Not specified"}</strong>
                  </div>
                  <div>
                    <span>Course ID</span>
                    <strong>#{course.id}</strong>
                  </div>
                </div>

                {course.description && (
                  <p className="task-course-description">
                    {course.description}
                  </p>
                )}

                <Link
                  to={`/courses/${course.id}`}
                  className="task-course-link"
                >
                  View Course <span>→</span>
                </Link>
              </>
            ) : (
              <p className="task-empty-course">
                Course information is currently unavailable.
              </p>
            )}
          </section>
        </main>

        <aside className="task-details-sidebar">
          <section className="task-details-card task-deadline-card">
            <span className="task-section-label">DEADLINE</span>
            <div className="task-deadline-icon">◷</div>
            <h3>{formatDate(task.deadline)}</h3>
            <p
              className={`task-deadline-info ${
                deadlineInfo.includes("overdue") ||
                deadlineInfo === "Due today"
                  ? "urgent"
                  : ""
              }`}
            >
              {deadlineInfo}
            </p>
          </section>

          <section className="task-details-card">
            <span className="task-section-label">TASK INFORMATION</span>
            <h3 className="task-info-title">Details</h3>

            <div className="task-info-list">
              <div>
                <span>Task ID</span>
                <strong>#{task.id}</strong>
              </div>
              <div>
                <span>Course ID</span>
                <strong>#{task.courseId || "—"}</strong>
              </div>
              <div>
                <span>Priority</span>
                <strong className={`task-info-priority ${priority}`}>
                  {priority}
                </strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{getStatusLabel(task.status)}</strong>
              </div>
            </div>
          </section>

          <section className="task-details-tip">
            <div className="task-tip-icon">✦</div>
            <h3>Stay on Track</h3>
            <p>
              Keep your progress updated and make sure to complete your task
              before the deadline.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default TaskDetails;
