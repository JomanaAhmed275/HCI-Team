
import axios from "axios";

const USERS_API =
  "https://6b1968ff024dcaf4a4c23e9c.mockapi.io/api/v1/users";

const COURSES_API =
  "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/courses";

const TASKS_API =
  "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/tasks";

// GET
export const getUsers = async () => {
  const response = await axios.get(USERS_API);
  return response.data;
};

export const addUser = async (userData) => {
  const response = await axios.post(USERS_API, userData);
  return response.data;
};

export const getCourses = async () => {
  const response = await axios.get(COURSES_API);
  return response.data;
};

export const getTasks = async () => {
  const response = await axios.get(TASKS_API);
  return response.data;
};

// POST
export const addCourse = async (courseData) => {
  const response = await axios.post(COURSES_API, courseData);
  return response.data;
};

export const addTask = async (taskData) => {
  const response = await axios.post(TASKS_API, taskData);
  return response.data;
};

// PUT / PATCH
export const updateUser = async (userId, updatedData) => {
  const response = await axios.patch(
    `${USERS_API}/${userId}`,
    updatedData
  );
  return response.data;
};

export const updateCourse = async (courseId, updatedData) => {
  const response = await axios.patch(
    `${COURSES_API}/${courseId}`,
    updatedData
  );
  return response.data;
};

export const updateTask = async (taskId, updatedData) => {
  const response = await axios.patch(
    `${TASKS_API}/${taskId}`,
    updatedData
  );
  return response.data;
};

// DELETE
export const deleteCourse = async (courseId) => {
  const response = await axios.delete(`${COURSES_API}/${courseId}`);
  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await axios.delete(`${TASKS_API}/${taskId}`);
  return response.data;
};
