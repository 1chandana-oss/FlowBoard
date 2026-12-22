
import { useState, useEffect } from "react";
import { FolderKanban, Plus, X, Pencil, Trash2 } from "lucide-react";
const initialProjects = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Redesign the company website and improve user experience.",
    category: "Design",
    progress: 75,
    status: "In Progress",
    deadline: "2026-12-24",
  },
  {
    id: 2,
    name: "Mobile App Development",
    description: "Develop a responsive mobile application.",
    category: "Development",
    progress: 45,
    status: "In Progress",
    deadline: "2026-12-28",
  },
  {
    id: 3,
    name: "Marketing Campaign",
    description: "Plan and execute the upcoming marketing campaign.",
    category: "Marketing",
    progress: 100,
    status: "Completed",
    deadline: "2026-12-18",
  },
];

const Projects = () => {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("flowboard-projects");
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [showForm, setShowForm] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    category: "Development",
    deadline: "",
  });

  useEffect(() => {
    localStorage.setItem("flowboard-projects", JSON.stringify(projects));
  }, [projects]);

  const handleAddProject = (e) => {
    e.preventDefault();

    const project = {
      ...newProject,
      id: Date.now(),
      progress: 0,
      status: "Not Started",
    };

    setProjects((previous) => [project, ...previous]);

    setNewProject({
      name: "",
      description: "",
      category: "Development",
      deadline: "",
    });

    setShowForm(false);
  };

  const handleEditProject = (project) => {
    setNewProject({
      name: project.name,
      description: project.description,
      category: project.category,
      deadline: project.deadline,
    });

    setEditingProjectId(project.id);
    setShowForm(true);
  };

  const handleDeleteProject = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmed) {
      setProjects((previous) =>
        previous.filter((project) => project.id !== id)
      );
    }
  };


  return (
    <section className="projects-page">
      <div className="page-heading">
        <div>
          <h1>Projects</h1>
          <p>Organize and track all your projects.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? "Close" : "New Project"}
        </button>
      </div>

      {showForm && (
        <form className="add-task-form" onSubmit={handleAddProject}>
          <h2>{editingProjectId !== null ? "Edit Project" : "Create New Project"}</h2>

          <div className="form-grid">
            <input
              type="text"
              placeholder="Project name"
              value={newProject.name}
              onChange={(e) =>
                setNewProject({ ...newProject, name: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Project description"
              value={newProject.description}
              onChange={(e) =>
                setNewProject({ ...newProject, description: e.target.value })
              }
              required
            />

            <select
              value={newProject.category}
              onChange={(e) =>
                setNewProject({ ...newProject, category: e.target.value })
              }
            >
              <option>Development</option>
              <option>Design</option>
              <option>Marketing</option>
              <option>Research</option>
            </select>

            <input
              type="date"
              value={newProject.deadline}
              onChange={(e) =>
                setNewProject({ ...newProject, deadline: e.target.value })
              }
              required
            />
          </div>

          <button type="submit" className="primary-button">
            {editingProjectId !== null ? "Update Project" : "Save Project"}
          </button>
        </form>
      )}

      <div className="projects-overview">
        <div className="task-summary-card">
          <span>Total Projects</span>
          <h2>{projects.length}</h2>
        </div>

        <div className="task-summary-card">
          <span>In Progress</span>
          <h2>{projects.filter((p) => p.status === "In Progress").length}</h2>
        </div>

        <div className="task-summary-card">
          <span>Completed</span>
          <h2>{projects.filter((p) => p.status === "Completed").length}</h2>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-page-top">
              <div className="project-page-icon">
                <FolderKanban size={21} />
              </div>

              <div className="project-actions">
                <button
                  className="project-action-button"
                  onClick={() => handleEditProject(project)}
                  title="Edit project"
                >
                  <Pencil size={15} />
                </button>

                <button
                  className="project-action-button delete"
                  onClick={() => handleDeleteProject(project.id)}
                  title="Delete project"
                >
                  <Trash2 size={15} />
                </button>
              </div>
              <div className="project-page-icon">
                <FolderKanban size={21} />
              </div>

              <span className={`project-page-status ${project.status === "Completed"
                ? "completed"
                : project.status === "In Progress"
                  ? "in-progress"
                  : "not-started"
                }`}>
                {project.status}
              </span>
            </div>

            <span className="project-page-category">{project.category}</span>

            <span className={`project-page-status ${project.status === "Completed"
                ? "completed"
                : project.status === "In Progress"
                  ? "in-progress"
                  : "not-started"
              }`}>
              {project.status}
            </span>

            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>

            <div className="progress-info">
              <span>Progress</span>
              <strong>{project.progress}%</strong>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill purple"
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

export default Projects;
