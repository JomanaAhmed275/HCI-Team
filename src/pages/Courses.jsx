import { useEffect, useMemo, useState } from "react";
import { getCourses, getTasks } from "../services/api";
import CourseCard from "../components/CourseCard";
import "../styles/Courses.css";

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

  useEffect(() => {
    let isMounted = true;

    async function loadCourses() {
      try {
        setLoading(true);
        setError("");
        const [coursesData, tasksData] = await Promise.all([getCourses(), getTasks()]);
        if (isMounted) {
          setCourses(Array.isArray(coursesData) ? coursesData : []);
          setTasks(Array.isArray(tasksData) ? tasksData : []);
        }
      } catch (err) {
        if (isMounted) setError("Couldn't load courses. Please try again.");
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadCourses();
    return () => { isMounted = false; };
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
      if (sortBy === "dueDate") return getCourseDeadline(a, tasks).localeCompare(getCourseDeadline(b, tasks));
      return 0;
    });

    return result;
  }, [courses, tasks, search, category, sortBy]);

  if (loading) return <div className="state-message">Loading courses...</div>;
  if (error) return <div className="state-message error-state">{error}</div>;

  return (
    <section className="courses-page">
      <div className="courses-toolbar">
        <div className="category-filters">
          {["All", "Computer Science", "Programming", "Database", "Other"].map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-chip ${category === item ? "selected" : ""}`}
              onClick={() => setCategory(item)}
            >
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
        <input
          type="search"
          placeholder="Search courses by name, code, or instructor..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <span>{filteredCourses.length} courses</span>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="empty-state">
          <span>📚</span>
          <h3>No courses found</h3>
          <p>Try changing your search or selected category.</p>
        </div>
      ) : (
        <div className="courses-grid">
          {filteredCourses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              index={index}
              tasks={tasks.filter((task) => String(task.courseId) === String(course.id))}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Courses;
