import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addCourse, getCourses, getUsers, updateCourse } from "../services/api";
import "../styles/CourseManagement.css";

const emptyForm = {
  courseTitle: "",
  code: "",
  instructor: "",
  description: "",
  userId: "",
};

function CourseForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const titleRef = useRef(null);

  const [form, setForm] = useState(emptyForm);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  useEffect(() => {
    let active = true;

    async function loadFormData() {
      try {
        setError("");
        const usersPromise = getUsers();
        const coursesPromise = isEdit ? getCourses() : Promise.resolve([]);
        const [usersData, coursesData] = await Promise.all([usersPromise, coursesPromise]);
        if (!active) return;

        const safeUsers = Array.isArray(usersData) ? usersData : [];
        setUsers(safeUsers);

        if (isEdit) {
          const existing = coursesData.find((course) => String(course.id) === String(id));
          if (!existing) {
            setError("Course not found.");
            return;
          }
          setForm({
            courseTitle: existing.courseTitle || "",
            code: existing.code || "",
            instructor: existing.instructor || "",
            description: existing.description || "",
            userId: existing.userId || "",
          });
        } else if (safeUsers.length) {
          setForm((current) => ({ ...current, userId: String(safeUsers[0].id) }));
        }
      } catch (err) {
        console.error(err);
        if (active) setError("Couldn't load the form data. Please refresh and try again.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadFormData();
    return () => { active = false; };
  }, [id, isEdit]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.courseTitle.trim() || !form.code.trim() || !form.instructor.trim() || !form.userId) {
      setError("Please complete the course name, code, instructor, and student fields.");
      return;
    }

    const payload = {
      courseTitle: form.courseTitle.trim(),
      code: form.code.trim(),
      instructor: form.instructor.trim(),
      description: form.description.trim(),
      userId: String(form.userId),
    };

    try {
      setSaving(true);
      const saved = isEdit ? await updateCourse(id, payload) : await addCourse(payload);
      navigate(isEdit ? `/courses/${id}` : `/courses/${saved.id}`, {
        replace: true,
        state: { message: isEdit ? "Course updated successfully." : "Course created successfully." },
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Couldn't save the course. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="management-state">Loading course form...</div>;

  return (
    <section className="course-management-page">
      <div className="management-back">
        <Link to={isEdit ? `/courses/${id}` : "/courses"}>← {isEdit ? "Back to Course" : "Back to Courses"}</Link>
      </div>
      <div className="form-card">
        <div className="form-card-heading">
          <span className="eyebrow">{isEdit ? "UPDATE COURSE INFORMATION" : "ADD TO YOUR STUDY PLAN"}</span>
          <h2>{isEdit ? "Edit Course" : "Add New Course"}</h2>
          <p>{isEdit ? "Keep your course information up to date." : "Enter the details of the course you want to manage."}</p>
        </div>

        {error && <div className="inline-error">{error}</div>}

        <form className="course-form" onSubmit={handleSubmit}>
          <label>
            Course Name <span>*</span>
            <input
              ref={titleRef}
              name="courseTitle"
              value={form.courseTitle}
              onChange={handleChange}
              placeholder="e.g. React.js Fundamentals"
              maxLength={100}
              required
            />
          </label>

          <div className="form-two-columns">
            <label>
              Course Code <span>*</span>
              <input
                name="code"
                value={form.code}
                onChange={handleChange}
                placeholder="e.g. CS101"
                maxLength={20}
                required
              />
            </label>
            <label>
              Instructor <span>*</span>
              <input
                name="instructor"
                value={form.instructor}
                onChange={handleChange}
                placeholder="Instructor name"
                maxLength={100}
                required
              />
            </label>
          </div>

          <label>
            Student / Owner <span>*</span>
            <select name="userId" value={form.userId} onChange={handleChange} required>
              <option value="">Select student</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.fullName} ({user.email})
                </option>
              ))}
            </select>
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write a short description about this course..."
              rows={5}
              maxLength={500}
            />
          </label>

          <div className="form-actions">
            <Link className="cancel-action" to={isEdit ? `/courses/${id}` : "/courses"}>Cancel</Link>
            <button className="primary-action" type="submit" disabled={saving || users.length === 0}>
              {saving ? "Saving..." : isEdit ? "Save Changes" : "Create Course"}
            </button>
          </div>
          {users.length === 0 && <small className="form-hint">No users found. Add a user before creating a course.</small>}
        </form>
      </div>
    </section>
  );
}

export default CourseForm;
