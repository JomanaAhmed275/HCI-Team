import { useEffect, useState } from "react";
import { STATUSES, PRIORITIES } from "./TaskList";

const toDateInput = (value) => {
  if (!value) return "";

  const date = new Date(value);
  if (isNaN(date.getTime())) return "";

  return date.toISOString().slice(0, 10);
};

function TaskForm({ task, courses, saving, onSave, onClose }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    courseId: "",
    status: "To Do",
    priority: "Medium",
    deadline: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm({
      title: task?.taskTitle ?? task?.title ?? "",
      description: task?.description ?? "",
      courseId: task?.courseId ? String(task.courseId) : "",
      status: task?.status ?? "To Do",
      priority: task?.priority ?? "Medium",
      deadline: toDateInput(task?.deadline ?? task?.dueDate),
    });

    setErrors({});
  }, [task]);

  const change = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Please enter a task title.";
    } else if (form.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters.";
    }

    if (!form.courseId) {
      newErrors.courseId = "Please select a course.";
    }

    if (!form.deadline) {
      newErrors.deadline = "Please select a deadline.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSave({
      title: form.title.trim(),
      description: form.description.trim(),
      courseId: form.courseId,
      status: form.status,
      priority: form.priority,
      deadline: form.deadline,
    });

    if (!task) {
      setForm({
        title: "",
        description: "",
        courseId: "",
        status: "To Do",
        priority: "Medium",
        deadline: "",
      });

      setErrors({});
    }
  };

  return (
    <form className="task-form" onSubmit={submit}>

      <div className="form-group">
        <label htmlFor="title">Task Title <span>*</span></label>
        <input
          id="title"
          name="title"
          className="field"
          value={form.title}
          onChange={change}
          placeholder="e.g. Complete React assignment"
        />
        {errors.title && <small className="form-error">{errors.title}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          className="field"
          rows="3"
          value={form.description}
          onChange={change}
          placeholder="Write a short description..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="courseId">Course <span>*</span></label>
        <select
          id="courseId"
          name="courseId"
          className="field"
          value={form.courseId}
          onChange={change}
        >
          <option value="">Choose your course</option>

          {courses.map((course) => (
            <option key={course.id} value={String(course.id)}>
              {course.courseTitle || course.name}
            </option>
          ))}
        </select>

        {errors.courseId && (
          <small className="form-error">{errors.courseId}</small>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"className="field"
            value={form.priority}
            onChange={change}
          >
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>{priority}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            className="field"
            value={form.status}
            onChange={change}
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="deadline">Deadline <span>*</span></label>
        <input
          id="deadline"
          name="deadline"
          type="date"
          className="field"
          value={form.deadline}
          onChange={change}
        />

        {errors.deadline && (
          <small className="form-error">{errors.deadline}</small>
        )}
      </div>

      <button
        type="submit"
        className="submit-task-btn"
        disabled={saving}
      >
        {saving
          ? "Saving..."
          : task
          ? "Save Changes →"
          : "+ Create Task"}
      </button>

      {task && (
        <button
          type="button"
          className="cancel-edit-btn"
          onClick={onClose}
          disabled={saving}
        >
          Cancel Editing
        </button>
      )}

      <p className="form-footer">
        ✦ Small steps lead to big achievements.
      </p>

    </form>
  );
}

export default TaskForm;