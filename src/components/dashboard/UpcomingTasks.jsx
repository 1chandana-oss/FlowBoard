
import { CalendarDays, Flag } from "lucide-react";

const tasks = [
  {
    id: 1,
    name: "Finalize homepage design",
    project: "Website Redesign",
    dueDate: "Dec 22, 2026",
    priority: "High",
    status: "In Progress",
  },
  {
    id: 2,
    name: "Complete user authentication",
    project: "Mobile App Development",
    dueDate: "Dec 24, 2026",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: 3,
    name: "Prepare campaign content",
    project: "Marketing Campaign",
    dueDate: "Dec 26, 2026",
    priority: "Low",
    status: "Pending",
  },
];

const UpcomingTasks = () => {
  return (
    <section className="upcoming-tasks">
      <div className="section-header">
        <div>
          <h2>Upcoming Tasks</h2>
          <p>Keep track of your next activities.</p>
        </div>
      </div>

      <div className="tasks-list">
        {tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <div className="task-details">
              <h3>{task.name}</h3>
              <p>{task.project}</p>
            </div>

            <div className="task-meta">
              <span className="task-date">
                <CalendarDays size={14} />
                {task.dueDate}
              </span>

              <span className={`task-priority ${task.priority.toLowerCase()}`}>
                <Flag size={13} />
                {task.priority}
              </span>

              <span className={`task-status ${task.status === "In Progress" ? "in-progress" : "pending"}`}>
                {task.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UpcomingTasks;
