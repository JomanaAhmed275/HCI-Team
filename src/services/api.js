import axios from "axios";

const USERS_API = "https://6b1968ff024dcaf4a4c23e9c.mockapi.io/api/v1/users";
const COURSES_API = "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/courses";
const TASKS_API = "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/tasks";

const api = axios.create({
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

async function getList(url) {
  const response = await api.get(url);
  return response.data;
}

export const getUsers = () => getList(USERS_API);
export const getCourses = () => getList(COURSES_API);
export const getTasks = () => getList(TASKS_API);

export const addCourse = async (courseData) =>
  (await api.post(COURSES_API, courseData)).data;

export const updateCourse = async (id, courseData) =>
  (await api.put(`${COURSES_API}/${id}`, courseData)).data;

export const patchCourse = async (id, courseData) =>
  (await api.patch(`${COURSES_API}/${id}`, courseData)).data;

export const deleteCourse = async (id) =>
  (await api.delete(`${COURSES_API}/${id}`)).data;

export const addTask = async (taskData) =>
  (await api.post(TASKS_API, taskData)).data;

export const updateTask = async (id, taskData) =>
  (await api.put(`${TASKS_API}/${id}`, taskData)).data;

export const patchTask = async (id, taskData) =>
  (await api.patch(`${TASKS_API}/${id}`, taskData)).data;

export const deleteTask = async (id) =>
  (await api.delete(`${TASKS_API}/${id}`)).data;

export const addUser = async (userData) =>
  (await api.post(USERS_API, userData)).data;
