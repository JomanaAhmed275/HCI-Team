
const USERS_API = "https://6b1968ff024dcaf4a4c23e9c.mockapi.io/api/v1/users";

const COURSES_API = "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/courses";

const TASKS_API = "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/tasks";

export const getUsers = async () => {
  const response = await fetch(USERS_API);
  if (!response.ok) throw new Error("Failed to fetch users");
  return response.json();
};

export const getCourses = async () => {
  const response = await fetch(COURSES_API);
  if (!response.ok) throw new Error("Failed to fetch courses");
  return response.json();
};

export const getTasks = async () => {
  const response = await fetch(TASKS_API);
  if (!response.ok) throw new Error("Failed to fetch tasks");
  return response.json();
};

export const addCourse = async (courseData) => {
  const response = await fetch(COURSES_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(courseData)
  });
  if (!response.ok) throw new Error("Failed to add course");
  return response.json();
};

export const addTask = async (taskData) => {
  const response = await fetch(TASKS_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData)
  });
  if (!response.ok) throw new Error("Failed to add task");
  return response.json();
};

export const updateTask = async (taskId, updatedData) => {
  const response = await fetch(`${TASKS_API}/${taskId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData)
  });

  if (!response.ok) throw new Error("Failed to update task");
  return response.json();
};