import { API_BASE_URL, API_ENDPOINTS } from "../config";
export const taskService = {
  /**
   * Fetch a single task by ID
   * @param {number} id - Task ID
   * @returns {Promise<Object>} Task data
   */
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

  /**
   * Fetch all tasks
   * @returns {Promise<Array>} Array of tasks
   */
  getTasks: async () => {
    try {
      const url = `${API_BASE_URL}${API_ENDPOINTS.TASKS}`;
      console.log("[taskService] getTasks calling:", url);
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(`Request failed (status ${res.status})`);
      }

      const data = await res.json();
      console.log("[taskService] getTasks success:", data);
      return data;
    } catch (err) {
      console.error("[taskService] getTasks error:", err);
      throw err;
    }
  },

  /**
   * Delete a task by ID
   * @param {number} id - Task ID
   * @returns {Promise<Object>} Response from server
   */
  deleteTask: async (id) => {
    try {
      const url = `${API_BASE_URL}${API_ENDPOINTS.DELETE(id)}`;
      console.log("[taskService] deleteTask calling:", url);
      const res = await fetch(url, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error(`Request failed (status ${res.status})`);
      }

      // Handle empty response (204 No Content or empty body)
      const contentType = res.headers.get("content-type");
      let data;

      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      } else {
        data = { success: true, message: "Task deleted successfully" };
      }

      console.log("[taskService] deleteTask success:", data);
      return data;
    } catch (err) {
      console.error("[taskService] deleteTask error:", err);
      throw err;
    }
  },

  /**
   * Create a new task
   * @param {Object} taskData - { name, description, status }
   * @returns {Promise<Object>} Created task
   */
  createTask: async (taskData) => {
    try {
      const url = `${API_BASE_URL}${API_ENDPOINTS.CREATE}`;
      console.log("[taskService] createTask calling:", url, taskData);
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
      console.log("[taskService] createTask success:", data);
      return data;
    } catch (err) {
      console.error("[taskService] createTask error:", err);
      throw err;
    }
  },

  /**
   * Update an existing task
   * @param {number} id - Task ID
   * @param {Object} taskData - { name, description, status }
   * @returns {Promise<Object>} Updated task
   */
  updateTask: async (id, taskData) => {
    try {
      const url = `${API_BASE_URL}${API_ENDPOINTS.UPDATE(id)}`;
      console.log("[taskService] updateTask calling:", url, taskData);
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
      console.log("[taskService] updateTask success:", data);
      return data;
    } catch (err) {
      console.error("[taskService] updateTask error:", err);
      throw err;
    }
  },
};
