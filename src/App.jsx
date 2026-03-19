import { useEffect, useState } from "react";
import "./App.css";
import { taskService } from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "pending",
  });

  // Mock data - replace with actual API call if needed
  const mockTasks = [
    {
      id: 1,
      name: "Design Homepage",
      description: "Create homepage layout",
      status: "completed",
    },
    {
      id: 2,
      name: "API Integration",
      description: "Connect frontend to backend",
      status: "in-progress",
    },
    {
      id: 3,
      name: "Database Setup",
      description: "Setup PostgreSQL database",
      status: "pending",
    },
    {
      id: 4,
      name: "Testing",
      description: "Unit test coverage",
      status: "pending",
    },
  ];

  const getStatusClass = (status) => {
    return `status-${status.toLowerCase().replace(/ /g, "-")}`;
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm(`Are you sure you want to delete task ${taskId}?`)) {
      return;
    }

    try {
      await taskService.deleteTask(taskId);
      // Remove task from list
      setTasks(tasks.filter((task) => task.id !== taskId));
      console.log(`Task ${taskId} deleted successfully`);
    } catch (err) {
      alert(`Failed to delete task: ${err.message}`);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const newTask = await taskService.createTask(formData);
      setTasks([...tasks, newTask]);
      setFormData({ name: "", description: "", status: "pending" });
      setShowForm(false);
      console.log("Task created successfully:", newTask);
    } catch (err) {
      alert(`Failed to create task: ${err.message}`);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditTask = (task) => {
    setEditingId(task.id);
    setFormData({
      name: task.name,
      description: task.description,
      status: task.status,
    });
    setShowForm(true);
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const updatedTask = await taskService.updateTask(editingId, formData);
      // Update task in list
      setTasks(
        tasks.map((task) => (task.id === editingId ? updatedTask : task)),
      );
      setFormData({ name: "", description: "", status: "pending" });
      setEditingId(null);
      setShowForm(false);
      console.log("Task updated successfully:", updatedTask);
    } catch (err) {
      alert(`Failed to update task: ${err.message}`);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ name: "", description: "", status: "pending" });
    setShowForm(false);
  };

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        // Load all tasks from backend
        const data = await taskService.getTasks();
        setTasks(data);
      } catch (err) {
        // If API fails, use mock data
        console.warn("API failed, using mock data:", err.message);
        setTasks(mockTasks);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  return (
    <main id="center">
      <h1>Tasks</h1>

      <button className="add-task-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "+ Add Task"}
      </button>

      {showForm && (
        <form
          className="task-form"
          onSubmit={editingId ? handleUpdateTask : handleCreateTask}
        >
          <h2>{editingId ? "Update Task" : "Create New Task"}</h2>
          <div className="form-group">
            <label htmlFor="name">Task Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleFormChange}
              placeholder="Enter task name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleFormChange}
              placeholder="Enter task description"
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status:</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleFormChange}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              {editingId ? "Update Task" : "Create Task"}
            </button>
            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancelEdit}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      )}

      {loading && <p className="loading">Loading…</p>}

      {error && (
        <div className="error">
          <p>Failed to load tasks: {error}</p>
        </div>
      )}

      {tasks.length > 0 && (
        <div className="task-container">
          {tasks.map((task) => (
            <div key={task.id} className="task-card">
              <p>
                <strong>Id:</strong> {task.id}
              </p>
              <p>
                <strong>Name:</strong> {task.name}
              </p>
              <p>
                <strong>Description:</strong> {task.description}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={`status ${getStatusClass(task.status)}`}>
                  {task.status}
                </span>
              </p>
              <button
                className="edit-btn"
                onClick={() => handleEditTask(task)}
                title="Edit task"
              >
                ✎
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDeleteTask(task.id)}
                title="Delete task"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default App;
