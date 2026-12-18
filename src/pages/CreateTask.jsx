
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  addTask,
  getCourses,
  getTasks,
  updateTask,
} from "../services/api";

import TaskForm from "./TaskForm";
import "../styles/tasks.css";

const normalizeTask = (task) => ({
  ...task,
  id: task.id ?? task.taskId,
  title: task.taskTitle ?? task.title ?? "",
});

function CreateTask() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  const [loading, setLoading] = useState(true);
  const [savingCreate, setSavingCreate] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  // Load courses and tasks
  useEffect(() => {
    const loadData = async () => {
      try {
        const [coursesData, tasksData] = await Promise.all([
          getCourses(),
          getTasks(),
        ]);

        setCourses(
          Array.isArray(coursesData) ? coursesData : []
        );

        setTasks(
          (Array.isArray(tasksData) ? tasksData : [])
            .map(normalizeTask)
            .filter((task) => task.title.trim() !== "")
        );

      } catch (error) {
        console.error("Error loading data:", error);
        alert("Unable to load tasks and courses.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Prepare task data
  const preparePayload = (data) => ({
    taskTitle: data.title,
    title: data.title,
    description: data.description,
    courseId: data.courseId,
    status: data.status,
    priority: data.priority,
    deadline: data.deadline,
  });

  // Create new task
  const handleCreate = async (data) => {
    setSavingCreate(true);

    try {
      await addTask(preparePayload(data));

      alert("Task created successfully!");

      navigate("/tasks");

    } catch (error) {
      console.error("Error creating task:", error);
      alert("Unable to create task. Please try again.");
    } finally {
      setSavingCreate(false);
    }
  };

  // Edit existing task
  const handleEdit = async (data) => {
    if (!selectedTask) return;

    setSavingEdit(true);

    try {
      await updateTask(
        selectedTask.id,
        preparePayload(data)
      );

      alert("Task updated successfully!");

      navigate("/tasks");

    } catch (error) {
      console.error("Error updating task:", error);
      alert("Unable to update task. Please try again.");
    } finally {
      setSavingEdit(false);
    }
  };

  if (loading) {
    return (
      <div className="tasks-page">
        <div className="loading-spinner"></div>
        <p>Loading tasks and courses...</p>
      </div>
    );
  }

  return (
    <div className="tasks-page">

      {/* Create Task Form */}
      <section className="create-task-section">

        <div className="section-heading">
          <div>
            <span className="section-label">NEW TASK</span>
            <h2>Create a Task</h2>
            <p>Enter your new task information below.</p>
          </div>

          <span className="form-icon">✦</span>
        </div>

        <TaskForm
          courses={courses}
          saving={savingCreate}
          onSave={handleCreate}
        />

      </section>

      {/* Edit Task Form */}
      <section className="create-task-section edit-task-section">

        <div className="section-heading">
          <div>
            <span className="section-label">UPDATE TASK</span>
            <h2>Edit Existing Task</h2>
            <p>Select a task and update its information.</p>
          </div>

          <span className="form-icon">✎</span>
        </div>

        <div className="form-group">
          <label htmlFor="selectTask">
            Select Task
          </label>

          <select
            id="selectTask"
            className="field"
            value={selectedTask?.id ?? ""}
            onChange={(e) => {
              const task = tasks.find(
                (item) => String(item.id) === e.target.value
              );

              setSelectedTask(task || null);
            }}
          >
            <option value="">Choose a task to edit</option>

            {tasks.map((task) => (
              <option key={task.id} value={task.id}>
                {task.title}
              </option>
            ))}
          </select>
        </div>

        {selectedTask ? (

          <TaskForm
            key={selectedTask.id}
            task={selectedTask}
            courses={courses}
            saving={savingEdit}
            onSave={handleEdit}
            onClose={() => setSelectedTask(null)}
          />

        ) : (

          <div className="task-empty">
            <p>
              Select a task from the list above to edit its details.
            </p>
          </div>

        )}

      </section>

      <button
        className="back-task-btn"
        onClick={() => navigate("/tasks")}
        disabled={savingCreate || savingEdit}
      >
        ← Back to Tasks
      </button>

    </div>
  );
}

export default CreateTask;
