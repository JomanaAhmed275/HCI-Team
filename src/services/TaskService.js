
const TASKS_API =
  "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/tasks";

export const updateTask = async (id, taskData) => {
  const response = await fetch(`${TASKS_API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(taskData),
  });

  if (!response.ok) {
    throw new Error("Failed to update task");
  }

  return response.json();
};

export const deleteTask = async (id) => {
  const response = await fetch(`${TASKS_API}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete task");
  }

  return response.json();
};
