
import { useState, useEffect } from "react";
import { CalendarDays, Flag, Plus, X } from "lucide-react";

const initialTasks = [
  {
    id: 1,
    name: "Finalize homepage design",
    project: "Website Redesign",
    dueDate: "2026-12-22",
    priority: "High",
    status: "In Progress",
  },
  {
    id: 2,
    name: "Complete user authentication",
    project: "Mobile App Development",
    dueDate: "2026-12-24",
    priority: "Medium",
    status: "To Do",
  },
  {
    id: 3,
    name: "Prepare campaign content",
    project: "Marketing Campaign",
    dueDate: "2026-12-26",
    priority: "Low",
    status: "To Do",
  },
  {
    id: 4,
    name: "Create dashboard wireframes",
    project: "Website Redesign",
    dueDate: "2026-12-18",
    priority: "High",
    status: "Completed",
  },
  {
    id: 5,
    name: "Test payment integration",
    project: "Mobile App Development",
    dueDate: "2026-12-28",
    priority: "Medium",
    status: "In Progress",
  },
];

const MyTasks = () => {
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("flowboard-tasks");

  return savedTasks ? JSON.parse(savedTasks) : initialTasks;
});
  useEffect(() => {
  localStorage.setItem("flowboard-tasks", JSON.stringify(tasks));
}, [tasks]);

  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [newTask, setNewTask] = useState({
    name: "",
    project: "",
    dueDate: "",
    priority: "Medium",
    status: "To Do",
  });

  const filters = ["All", "To Do", "In Progress", "Completed"];

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  const handleAddTask = (e) => {
    e.preventDefault();

    const task = {
      ...newTask,
      id: Date.now(),
    };

    setTasks((previousTasks) => [task, ...previousTasks]);

    setNewTask({
      name: "",
      project: "",
      dueDate: "",
      priority: "Medium",
      status: "To Do",
    });

    setShowForm(false);
    setFilter("All");
  };

  const handleStatusChange = (id, status) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  return (
    <section className="my-tasks-page">
      <div className="page-heading">
        <div>
          <h1>My Tasks</h1>
          <p>Manage and track all your tasks in one place.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? "Close" : "Add Task"}
        </button>
      </div>

      {showForm && (
        <form className="add-task-form" onSubmit={handleAddTask}>
          <h2>Create New Task</h2>

          <div className="form-grid">
            <input
              type="text"
              placeholder="Task name"
              value={newTask.name}
              onChange={(e) =>
                setNewTask({ ...newTask, name: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Project name"
              value={newTask.project}
              onChange={(e) =>
                setNewTask({ ...newTask, project: e.target.value })
              }
              required
            />

            <input
              type="date"
              value={newTask.dueDate}
              onChange={(e) =>
                setNewTask({ ...newTask, dueDate: e.target.value })
              }
              required
            />

            <select
              value={newTask.priority}
              onChange={(e) =>
                setNewTask({ ...newTask, priority: e.target.value })
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <button type="submit" className="primary-button">
            Save Task
          </button>
        </form>
      )}

      <div className="task-summary">
        <div className="task-summary-card">
          <span>Total Tasks</span>
          <h2>{tasks.length}</h2>
        </div>

        <div className="task-summary-card">
          <span>To Do</span>
          <h2>{tasks.filter((t) => t.status === "To Do").length}</h2>
        </div>

        <div className="task-summary-card">
          <span>In Progress</span>
          <h2>{tasks.filter((t) => t.status === "In Progress").length}</h2>
        </div>

        <div className="task-summary-card">
          <span>Completed</span>
          <h2>{tasks.filter((t) => t.status === "Completed").length}</h2>
        </div>
      </div>

      <div className="task-filter-section">
        <h2>All Tasks</h2>

        <div className="task-filters">
          {filters.map((item) => (
            <button
              key={item}
              className={
                filter === item ? "filter-button active" : "filter-button"
              }
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="my-task-list">
        {filteredTasks.map((task) => (
          <div className="my-task-card" key={task.id}>
            <div className="my-task-details">
              <h3>{task.name}</h3>
              <p>{task.project}</p>
            </div>

            <div className="my-task-meta">
              <span className={`task-priority ${task.priority.toLowerCase()}`}>
                <Flag size={14} />
                {task.priority}
              </span>

              <span className="task-date">
                <CalendarDays size={14} />
                {task.dueDate}
              </span>

              <select
                className={`status-select ${task.status.toLowerCase().replace(" ", "-")}`}
                value={task.status}
                onChange={(e) =>
                  handleStatusChange(task.id, e.target.value)
                }
              >
                {filters.slice(1).map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}

        {filteredTasks.length === 0 && (
          <p className="empty-tasks">No tasks found.</p>
        )}
      </div>
    </section>
  );
};

export default MyTasks;

