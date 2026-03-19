// API Configuration
// In development: use relative URLs (proxied by Vite)
// In production: use absolute URLs from .env.production
export const API_BASE_URL =
  import.meta.env.MODE === "production" && import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL
    : ""; // Empty string = relative URLs (use Vite proxy)

// API endpoints
export const API_ENDPOINTS = {
  TASK: (id) => `/tasks/getTask/${id}`,
  TASKS: "/tasks/allTasks",
  DELETE: (id) => `/tasks/deleteTask/${id}`,
  CREATE: "/tasks/addTask",
  UPDATE: (id) => `/tasks/updateTask/${id}`,
};
