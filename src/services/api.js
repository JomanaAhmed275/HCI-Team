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
export const getUsers = async () => (await api.get(USERS_API)).data;
export const getUserById = async (userId) => (await api.get(`${USERS_API}/${userId}`)).data;
export const addUser = async (userData) => (await api.post(USERS_API, userData)).data;
export const updateUser = async (userId, updatedData) => (await api.patch(`${USERS_API}/${userId}`, updatedData)).data;
export const deleteUser = async (userId) => (await api.delete(`${USERS_API}/${userId}`)).data;

// ================= COURSES =================
export const getCourses = async () => (await api.get(COURSES_API)).data;
export const getCourseById = async (courseId) => (await api.get(`${COURSES_API}/${courseId}`)).data;
export const addCourse = async (courseData) => (await api.post(COURSES_API, courseData)).data;
export const updateCourse = async (courseId, updatedData) => (await api.patch(`${COURSES_API}/${courseId}`, updatedData)).data;
export const putCourse = async (courseId, courseData) => (await api.put(`${COURSES_API}/${courseId}`, courseData)).data;
export const patchCourse = async (courseId, courseData) => (await api.patch(`${COURSES_API}/${courseId}`, courseData)).data;
export const deleteCourse = async (courseId) => (await api.delete(`${COURSES_API}/${courseId}`)).data;

// ================= TASKS =================
export const getTasks = async () => (await api.get(TASKS_API)).data;
export const getTaskById = async (taskId) => (await api.get(`${TASKS_API}/${taskId}`)).data;
export const addTask = async (taskData) => (await api.post(TASKS_API, taskData)).data;
export const updateTask = async (taskId, updatedData) => (await api.patch(`${TASKS_API}/${taskId}`, updatedData)).data;
export const putTask = async (taskId, taskData) => (await api.put(`${TASKS_API}/${taskId}`, taskData)).data;
export const patchTask = async (taskId, taskData) => (await api.patch(`${TASKS_API}/${taskId}`, taskData)).data;
export const deleteTask = async (taskId) => (await api.delete(`${TASKS_API}/${taskId}`)).data;
