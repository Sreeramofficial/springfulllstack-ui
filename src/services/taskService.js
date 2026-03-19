import { API_BASE_URL, API_ENDPOINTS } from "../config";
export const taskService = {
  getTask: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.TASK(id)}`);

      if (!res.ok) {
        throw new Error(`Request failed (status ${res.status})`);
      }

      return await res.json();
    } catch (err) {
      console.error("[taskService] getTask error:", err);
      throw err;
    }
  },

  getTasks: async () => {
    try {
      const url = `${API_BASE_URL}${API_ENDPOINTS.TASKS}`;
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(`Request failed (status ${res.status})`);
      }

      const data = await res.json();
      return data;
    } catch (err) {
      console.error("[taskService] getTasks error:", err);
      throw err;
    }
  },
  deleteTask: async (id) => {
    try {
      const url = `${API_BASE_URL}${API_ENDPOINTS.DELETE(id)}`;
      const res = await fetch(url, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error(`Request failed (status ${res.status})`);
      }
      const contentType = res.headers.get("content-type");
      let data;

      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      } else {
        data = { success: true, message: "Task deleted successfully" };
      }
      return data;
    } catch (err) {
      console.error("[taskService] deleteTask error:", err);
      throw err;
    }
  },
  createTask: async (taskData) => {
    try {
      const url = `${API_BASE_URL}${API_ENDPOINTS.CREATE}`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!res.ok) {
        throw new Error(`Request failed (status ${res.status})`);
      }

      const data = await res.json();
      return data;
    } catch (err) {
      console.error("[taskService] createTask error:", err);
      throw err;
    }
  },

  updateTask: async (id, taskData) => {
    try {
      const url = `${API_BASE_URL}${API_ENDPOINTS.UPDATE(id)}`;
      const res = await fetch(url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!res.ok) {
        throw new Error(`Request failed (status ${res.status})`);
      }
      const data = await res.json();
      return data;
    } catch (err) {
      console.error("[taskService] updateTask error:", err);
      throw err;
    }
  },
};
