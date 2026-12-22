import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Analytics = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const loadData = () => {
      const savedTasks = localStorage.getItem("flowboard-tasks");
      const savedProjects = localStorage.getItem("flowboard-projects");

      setTasks(savedTasks ? JSON.parse(savedTasks) : []);
      setProjects(savedProjects ? JSON.parse(savedProjects) : []);
    };

    loadData();

    window.addEventListener("storage", loadData);

    return () => {
      window.removeEventListener("storage", loadData);
    };
  }, []);

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const taskStatusData = [
    { name: "Completed", value: completedTasks },
    { name: "In Progress", value: inProgressTasks },
    { name: "To Do", value: pendingTasks },
  ];

  const priorityData = [
    {
      priority: "High",
      count: tasks.filter((task) => task.priority === "High").length,
    },
    {
      priority: "Medium",
      count: tasks.filter((task) => task.priority === "Medium").length,
    },
    {
      priority: "Low",
      count: tasks.filter((task) => task.priority === "Low").length,
    },
  ];

  const COLORS = ["#6254d9", "#e6a23c", "#36a875"];

  return (
    <section className="analytics-page">
      <div className="page-heading">
        <div>
          <h1>Analytics</h1>
          <p>Track your workspace performance and productivity.</p>
        </div>
      </div>

      <div className="analytics-stats">
        <div className="analytics-card">
          <p>Total Tasks</p>
          <h2>{tasks.length}</h2>
        </div>

        <div className="analytics-card">
          <p>Completed Tasks</p>
          <h2>{completedTasks}</h2>
        </div>

        <div className="analytics-card">
          <p>In Progress</p>
          <h2>{inProgressTasks}</h2>
        </div>

        <div className="analytics-card">
          <p>Total Projects</p>
          <h2>{projects.length}</h2>
        </div>
      </div>

      <div className="analytics-charts">
        <div className="analytics-chart-card">
          <h3>Tasks by Priority</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="priority" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#6254d9" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-chart-card">
          <h3>Task Status Distribution</h3>

          {tasks.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={taskStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  {taskStatusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="analytics-empty">
              Add tasks to view the chart.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Analytics;