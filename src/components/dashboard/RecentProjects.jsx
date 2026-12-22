
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "Website Redesign",
    category: "Design",
    progress: 75,
    status: "In Progress",
    color: "purple",
    deadline: "Dec 24, 2026",
  },
  {
    id: 2,
    name: "Mobile App Development",
    category: "Development",
    progress: 45,
    status: "In Progress",
    color: "blue",
    deadline: "Dec 28, 2026",
  },
  {
    id: 3,
    name: "Marketing Campaign",
    category: "Marketing",
    progress: 100,
    status: "Completed",
    color: "green",
    deadline: "Dec 18, 2026",
  },
];

const RecentProjects = () => {
  return (
    <section className="recent-projects">
      <div className="section-header">
        <div>
          <h2>Recent Projects</h2>
          <p>Track the progress of your projects.</p>
        </div>

        <button className="view-all-button">
          View All <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-top">
              <div>
                <span className={`project-category ${project.color}`}>
                  {project.category}
                </span>
                <h3>{project.name}</h3>
              </div>

              <span className={`project-status ${project.color}`}>
                {project.status}
              </span>
            </div>

            <div className="progress-info">
              <span>Progress</span>
              <strong>{project.progress}%</strong>
            </div>

            <div className="progress-bar">
              <div
                className={`progress-fill ${project.color}`}
                style={{ width: `${project.progress}%` }}
              />
            </div>

            <div className="project-footer">
              <span>Deadline</span>
              <strong>{project.deadline}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
