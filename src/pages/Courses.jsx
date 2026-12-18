import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { deleteCourse, getCourses, getTasks } from "../services/api";
import CourseCard from "../components/CourseCard";
import ConfirmModal from "../components/ConfirmModal";
import "../styles/Courses.css";
import "../styles/CourseManagement.css";
import "../styles/courseDetalis.css";

function getCategory(course) {
  const text = `${course.courseTitle || ""} ${course.code || ""}`.toLowerCase();
  if (text.includes("database") || text.includes("sql") || text.includes("db")) return "Database";
  if (text.includes("programming") || text.includes("java") || text.includes("python") || text.includes("javascript") || text.includes("react") || text.includes("web")) return "Programming";
  if (text.includes("computer") || text.includes("network") || text.includes("data structure") || text.includes("software")) return "Computer Science";
  return "Other";
}

function getCourseDeadline(course, tasks) {
  const dates = tasks
    .filter((task) => String(task.courseId) === String(course.id) && task.deadline)
    .map((task) => task.deadline)
    .sort();
  return dates[0] || "9999-12-31";
}

function Courses() {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("dueDate");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const [coursesData, tasksData] = await Promise.all([getCourses(), getTasks()]);
      setCourses(Array.isArray(coursesData) ? coursesData : []);
      setTasks(Array.isArray(tasksData) ? tasksData : []);
    } catch (err) {
      console.error(err);
      setError("Couldn't load courses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredCourses = useMemo(() => {
    const result = courses.filter((course) => {
      const query = search.toLowerCase().trim();
      const matchesSearch =
        (course.courseTitle || "").toLowerCase().includes(query) ||
        (course.code || "").toLowerCase().includes(query) ||
        (course.instructor || "").toLowerCase().includes(query);
      const matchesCategory = category === "All" || getCategory(course) === category;
      return matchesSearch && matchesCategory;
    });

    result.sort((a, b) => {
      if (sortBy === "name") return (a.courseTitle || "").localeCompare(b.courseTitle || "");
      return getCourseDeadline(a, tasks).localeCompare(getCourseDeadline(b, tasks));
    });
    return result;
  }, [courses, tasks, search, category, sortBy]);

  const confirmDelete = async () => {
    if (!courseToDelete) return;
    try {
      setDeleting(true);
      await deleteCourse(courseToDelete.id);
      setCourses((current) => current.filter((course) => String(course.id) !== String(courseToDelete.id)));
      setCourseToDelete(null);
    } catch (err) {
      console.error(err);
      setError("Couldn't delete this course. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <div className="state-message">Loading courses...</div>;

  return (
    <section className="courses-page">
      <div className="courses-page-heading">
        <div>
          <h2>All Courses</h2>
          <p>Organize your learning and keep track of each course.</p>
        </div>
        <Link className="primary-action" to="/courses/new">+ Add Course</Link>
      </div>

      {error && <div className="inline-error">{error}</div>}

      <div className="courses-toolbar">
        <div className="category-filters">
          {["All", "Computer Science", "Programming", "Database", "Other"].map((item) => (
            <button key={item} type="button"
              className={`filter-chip ${category === item ? "selected" : ""}`}
              onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        <label className="sort-control">
          <span>Sort by:</span>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="dueDate">Due Date</option>
            <option value="name">Course Name</option>
          </select>
        </label>
      </div>

      <div className="courses-search-row">
        <input type="search" placeholder="Search by course name, code, or instructor..."
          value={search} onChange={(event) => setSearch(event.target.value)} />
        <span>{filteredCourses.length} courses</span>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="empty-state">
          <span>📚</span><h3>No courses found</h3>
          <p>Try changing your search or selected category.</p>
          <Link className="primary-action" to="/courses/new">Add your first course</Link>
        </div>
      ) : (
        <div className="courses-grid">
          {filteredCourses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              index={index}
              tasks={tasks.filter((task) => String(task.courseId) === String(course.id))}
              onDelete={() => setCourseToDelete(course)}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(courseToDelete)}
        title="Delete this course?"
        message="The course will be removed. Tasks linked to it are not automatically deleted and may remain without a course."
        confirmText={deleting ? "Deleting..." : "Delete Course"}
        busy={deleting}
        onCancel={() => setCourseToDelete(null)}
        onConfirm={confirmDelete}
      />
    </section>
  );
}

export default Courses;
