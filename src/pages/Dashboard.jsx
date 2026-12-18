import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getCourses, getTasks } from "../services/api";
import StatCard from "../components/StatCard";
import CourseCard from "../components/CourseCard";
import "../styles/Dashboard.css";
import "../styles/Courses.css";

const normalizeStatus = (status = "") => {
  const value = status.toLowerCase().replaceAll("_", "-").trim();
  if (value === "completed" || value === "complete") return "completed";
  if (value === "in-progress" || value === "in progress") return "in-progress";
  return "pending";
};

const formatDate = (date) => {
  if (!date) return "No deadline";
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");
        const [coursesData, tasksData] = await Promise.all([getCourses(), getTasks()]);
        if (isMounted) {
          setCourses(Array.isArray(coursesData) ? coursesData : []);
          setTasks(Array.isArray(tasksData) ? tasksData : []);
        }
      } catch (err) {
        if (isMounted) setError("Couldn't load dashboard data. Please check your connection and try again.");
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadDashboard();
    return () => { isMounted = false; };
  }, []);

  const completedTasks = tasks.filter((task) => normalizeStatus(task.status) === "completed").length;
  const inProgressTasks = tasks.filter((task) => normalizeStatus(task.status) === "in-progress").length;
  const pendingTasks = tasks.filter((task) => normalizeStatus(task.status) === "pending").length;
  const progress = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const upcomingTasks = useMemo(() => {
    return tasks
      .filter((task) => normalizeStatus(task.status) !== "completed" && task.deadline)
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
      .slice(0, 4);
  }, [tasks]);

  const recentTasks = tasks.slice(-4).reverse();

  const getCourseName = (courseId) =>
    courses.find((course) => String(course.id) === String(courseId))?.courseTitle || "General";

  if (loading) return <div className="state-message">Loading your dashboard...</div>;
  if (error) return <div className="state-message error-state">{error}</div>;

  return (
    <section className="dashboard-page">
      <div className="stats-grid">
        <StatCard icon="▣" label="Total Courses" value={courses.length} note="Your enrolled courses" />
        <StatCard icon="▤" label="Total Tasks" value={tasks.length} note="Across all courses" />
        <StatCard icon="✓" label="Completed Tasks" value={completedTasks} note={`${inProgressTasks} in progress · ${pendingTasks} to do`} />
        <article className="stat-card progress-stat">
          <div className="donut" style={{ "--progress": `${progress}%` }}>
            <span>{progress}%</span>
          </div>
          <div className="stat-info">
            <span className="stat-label">Overall Progress</span>
            <strong className="progress-caption">{progress >= 70 ? "On Track" : "Keep Going"}</strong>
            <small>{completedTasks} of {tasks.length} tasks completed</small>
          </div>
        </article>
      </div>

      <div className="dashboard-columns">
        <section className="panel courses-panel">
          <div className="panel-heading">
            <h2>My Courses</h2>
            <Link to="/courses" className="view-all">View All <span>→</span></Link>
          </div>
          {courses.length === 0 ? (
            <p className="empty-message">No courses found yet.</p>
          ) : (
            <div className="dashboard-course-list">
              {courses.slice(0, 4).map((course, index) => (
                <div className="dashboard-course-row" key={course.id}>
                  <div className={`mini-course-icon symbol-${index % 6}`}>
                    {["⚛", "</>", "▤", "▱", "⌘", "◈"][index % 6]}
                  </div>
                  <div className="dashboard-course-info">
                    <strong>{course.courseTitle}</strong>
                    <small>{course.instructor || "Instructor not set"}</small>
                  </div>
                  <span className="row-arrow">›</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel deadlines-panel">
          <div className="panel-heading">
            <h2>Upcoming Deadlines</h2>
            <Link to="/tasks" className="view-all">View All <span>→</span></Link>
          </div>
          {upcomingTasks.length === 0 ? (
            <p className="empty-message">No upcoming deadlines. Great job!</p>
          ) : (
            <div className="deadline-list">
              {upcomingTasks.map((task) => (
                <div className="deadline-row" key={task.id}>
                  <span className={`status-circle ${normalizeStatus(task.status)}`} />
                  <div className="deadline-task">
                    <strong>{task.taskTitle}</strong>
                    <small>{getCourseName(task.courseId)}</small>
                  </div>
                  <span className={`priority priority-${(task.priority || "low").toLowerCase()}`}>
                    {task.priority || "Low"}
                  </span>
                  <span className="deadline-date">▢ {formatDate(task.deadline)}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel activity-panel">
          <div className="panel-heading">
            <h2>Recent Tasks</h2>
            <Link to="/tasks" className="view-all">View All <span>→</span></Link>
          </div>
          {recentTasks.length === 0 ? (
            <p className="empty-message">Your recent tasks will appear here.</p>
          ) : (
            <div className="activity-list">
              {recentTasks.map((task) => (
                <div className="activity-row" key={task.id}>
                  <span className={`activity-icon ${normalizeStatus(task.status)}`}>
                    {normalizeStatus(task.status) === "completed" ? "✓" : "◷"}
                  </span>
                  <div>
                    <strong>{task.taskTitle}</strong>
                    <small>{getCourseName(task.courseId)} · {normalizeStatus(task.status).replace("-", " ")}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="learning-banner">
          <div>
            <h2>Keep Learning!</h2>
            <p>You're closer to your goals.</p>
            <Link to="/courses" className="explore-button">Explore Courses <span>→</span></Link>
          </div>
          <div className="banner-art" aria-hidden="true">🎓<span>📚</span></div>
        </section>
      </div>

      <section className="extra-course-section">
        <div className="panel-heading">
          <h2>Course Progress</h2>
          <Link to="/courses" className="view-all">All Courses →</Link>
        </div>
        <div className="dashboard-course-cards">
          {courses.slice(0, 2).map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              index={index}
              tasks={tasks.filter((task) => String(task.courseId) === String(course.id))}
            />
          ))}
        </div>
      </section>
    </section>
  );
}

export default Dashboard;
