import RecentProjects from "../components/dashboard/RecentProjects";
import UpcomingTasks from "../components/dashboard/UpcomingTasks";
import {
  FolderKanban,
  CheckCircle2,
  Clock,
  ListTodo
} from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Projects",
      value: "12",
      icon: FolderKanban,
      color: "purple"
    },
    {
      title: "Completed Tasks",
      value: "48",
      icon: CheckCircle2,
      color: "green"
    },
    {
      title: "Pending Tasks",
      value: "16",
      icon: Clock,
      color: "orange"
    },
    {
      title: "Total Tasks",
      value: "64",
      icon: ListTodo,
      color: "blue"
    }
  ];

  return (
      <section className="dashboard">

        <div className="welcome-section">
          <div>
            <h1>Welcome back, Chandana 👋</h1>
            <p>Here's what's happening with your projects today.</p>
          </div>

          <button className="primary-button">
            + New Project
          </button>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.title}>
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            );
          })}
        </div>
    <RecentProjects />
    <UpcomingTasks />
      </section>
  );
};

export default Dashboard;
