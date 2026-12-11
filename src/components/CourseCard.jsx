import { Link } from "react-router-dom";

const icons = ["⚛", "</>", "▤", "▱", "⌘", "◈"];

function CourseCard({ course, index, tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status?.toLowerCase() === "completed").length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  return (
    <article className="course-card">
      <div className={`course-symbol symbol-${index % 6}`}>{icons[index % 6]}</div>
      <div className="course-card-content">
        <div className="course-card-heading">
          <div>
            <h3>{course.courseTitle || "Untitled Course"}</h3>
            <p>{course.code || "No code"} <span>•</span> {course.instructor || "Instructor not set"}</p>
          </div>
          <button className="more-button" type="button" aria-label="More options">⋮</button>
        </div>
        <p className="course-description">
          {course.description || "No description available."}
        </p>
        <div className="course-card-footer">
          <div className="course-progress-area">
            <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
            <small>{progress}% Complete</small>
          </div>
          <span className="task-count">▣ {total} Tasks</span>
          <Link className="details-button" to={`/courses/${course.id}`}>
            View Details <span>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
