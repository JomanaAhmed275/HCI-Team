import axios from "axios";

const USERS_API = "https://6b1968ff024dcaf4a4c23e9c.mockapi.io/api/v1/users";
const COURSES_API = "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/courses";
const TASKS_API = "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/tasks";

// Axios Configuration
const api = axios.create({
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ================= USERS =================

// Get all users
export const getUsers = async () => {
  const response = await api.get(USERS_API);
  return response.data;
};

// Get one user
export const getUserById = async (userId) => {
  const response = await api.get(${USERS_API}/${userId});
  return response.data;
};

// Create user
export const addUser = async (userData) => {
  const response = await api.post(USERS_API, userData);
  return response.data;
};

// Update user
export const updateUser = async (userId, updatedData) => {
  const response = await api.patch(
    ${USERS_API}/${userId},
    updatedData
  );
  return response.data;
};

// Delete user
export const deleteUser = async (userId) => {
  const response = await api.delete(${USERS_API}/${userId});
  return response.data;
};

// ================= COURSES =================

// Get all courses
export const getCourses = async () => {
  const response = await api.get(COURSES_API);
  return response.data;
};

// Get one course
export const getCourseById = async (courseId) => {
  const response = await api.get(${COURSES_API}/${courseId});
  return response.data;
};

// Add course
export const addCourse = async (courseData) => {
  const response = await api.post(COURSES_API, courseData);
  return response.data;
};

// Update course (PATCH - main)
export const updateCourse = async (courseId, updatedData) => {
  const response = await api.patch(
    ${COURSES_API}/${courseId},
    updatedData
  );
  return response.data;
};

// Update course (PUT - Rana's functionality)
export const putCourse = async (courseId, courseData) => {
  const response = await api.put(
    ${COURSES_API}/${courseId},
    courseData
  );
  return response.data;
};

// Patch course
export const patchCourse = async (courseId, courseData) => {
  const response = await api.patch(
    ${COURSES_API}/${courseId},
    courseData
  );
  return response.data;
};

// Delete course
export const deleteCourse = async (courseId) => {
  const response = await api.delete(${COURSES_API}/${courseId});
  return response.data;
};

// ================= TASKS =================

// Get all tasks
export const getTasks = async () => {
  const response = await api.get(TASKS_API);
  return response.data;
};

// Get one task
export const getTaskById = async (taskId) => {
  const response = await api.get(${TASKS_API}/${taskId});
  return response.data;
};

// Add task
export const addTask = async (taskData) => {
  const response = await api.post(TASKS_API, taskData);
  return response.data;
};

// Update task (PATCH - main)
export const updateTask = async (taskId, updatedData) => {
  const response = await api.patch(
    ${TASKS_API}/${taskId},
    updatedData
  );
  return response.data;
};

// Update task (PUT - Rana's functionality)
export const putTask = async (taskId, taskData) => {
  const response = await api.put(
    ${TASKS_API}/${taskId},
    taskData
  );
  return response.data;
};

// Patch task
export const patchTask = async (taskId, taskData) => {
  const response = await api.patch(
    ${TASKS_API}/${taskId},
    taskData
  );
  return response.data;
};

// Delete task
export const deleteTask = async (taskId) => {
  const response = await api.delete(${TASKS_API}/${taskId});
  return response.data;
};