import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteCourse, getCourses, getTasks } from "../services/api";
import ConfirmModal from "../components/ConfirmModal";
import NotFound from "./NotFound";
import "../styles/CourseManagement.css";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        setError("");
        setNotFound(false);
        const [allCourses, allTasks] = await Promise.all([getCourses(), getTasks()]);
        if (!active) return;
        const found = allCourses.find((item) => String(item.id) === String(id));
        if (!found) {
          setNotFound(true);
          return;
        }
        setCourse(found);
        setTasks(allTasks.filter((task) => String(task.courseId) === String(found.id)));
      } catch (err) {
        console.error(err);
        if (active) setError("Unable to load course details. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [id]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteCourse(id);
      navigate("/courses", { replace: true, state: { message: "Course deleted successfully." } });
    } catch (err) {
      console.error(err);
      setError("Couldn't delete this course. Please try again.");
      setShowDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <div className="management-state">Loading course details...</div>;
  if (notFound) {
    return (
      <NotFound
        title="Course not found"
        message="This course doesn't exist or may have been deleted."
        backTo="/courses"
        backLabel="Back to Courses"
      />
    );
  }
  if (error && !course) return <div className="management-state error-text">{error}<p><Link to="/courses">Back to Courses</Link></p></div>;
  if (!course) return null;

  const completed = tasks.filter((task) => (task.status || "").toLowerCase() === "completed").length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <section className="course-management-page">
      <div className="management-back"><Link to="/courses">← Back to Courses</Link></div>
      {error && <div className="inline-error">{error}</div>}
      <div className="course-detail-hero">
        <div className="detail-course-icon">▣</div>
        <div className="detail-heading">
          <span className="eyebrow">COURSE DETAILS</span>
          <h2>{course.courseTitle}</h2>
          <p>{course.code || "No course code"} <span>·</span> {course.instructor || "Instructor not assigned"}</p>
        </div>
        <div className="detail-actions">
          <Link className="primary-action" to={`/courses/${course.id}/edit`}>Edit Course</Link>
          <button className="danger-outline" type="button" onClick={() => setShowDelete(true)}>Delete</button>
        </div>
      </div>

      <div className="detail-stats">
        <article><span>Total Tasks</span><strong>{tasks.length}</strong></article>
        <article><span>Completed</span><strong>{completed}</strong></article>
        <article><span>Course Progress</span><strong>{progress}%</strong></article>
      </div>

      <div className="detail-content-grid">
        <section className="management-panel">
          <h3>About this course</h3>
          <p className="course-full-description">{course.description || "No course description has been added yet."}</p>
          <div className="course-meta">
            <div><span>Course Code</span><strong>{course.code || "—"}</strong></div>
            <div><span>Instructor</span><strong>{course.instructor || "—"}</strong></div>
            <div><span>Student ID</span><strong>{course.userId || "—"}</strong></div>
          </div>
        </section>

        <section className="management-panel">
          <div className="management-panel-heading">
            <h3>Tasks in this course</h3>
            <span>{tasks.length} tasks</span>
          </div>
          {tasks.length === 0 ? (
            <p className="management-empty">There are no tasks linked to this course yet.</p>
          ) : (
            <div className="course-task-list">
              {tasks.map((task) => (
                <div className="course-task-row" key={task.id}>
                  <div className="course-task-main">
                    <strong>{task.taskTitle || "Untitled task"}</strong>
                    <small>{task.deadline ? `Due ${task.deadline}` : "No deadline"}</small>
                  </div>
                  <span className={`task-status-pill status-${(task.status || "pending").toLowerCase().replaceAll(" ", "-")}`}>
                    {(task.status || "pending").replaceAll("-", " ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <ConfirmModal
        open={showDelete}
        title="Delete this course?"
        message="This action permanently removes the course. Tasks linked to it may remain in the API, so check them before deleting."
        confirmText={deleting ? "Deleting..." : "Delete Course"}
        busy={deleting}
        onCancel={() => setShowDelete(false)}
        onConfirm={handleDelete}
      />
    </section>
  );
}

export default CourseDetails;
