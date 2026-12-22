import { Mail, Briefcase, Plus } from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Project Manager",
    email: "alex@flowboard.com",
    projects: 4,
    initials: "AM",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    role: "UI/UX Designer",
    email: "sarah@flowboard.com",
    projects: 3,
    initials: "SW",
  },
  {
    id: 3,
    name: "David Miller",
    role: "Frontend Developer",
    email: "david@flowboard.com",
    projects: 2,
    initials: "DM",
  },
  {
    id: 4,
    name: "Emily Johnson",
    role: "Backend Developer",
    email: "emily@flowboard.com",
    projects: 3,
    initials: "EJ",
  },
  {
    id: 5,
    name: "Michael Brown",
    role: "Data Analyst",
    email: "michael@flowboard.com",
    projects: 2,
    initials: "MB",
  },
  {
    id: 6,
    name: "Sophia Davis",
    role: "Marketing Specialist",
    email: "sophia@flowboard.com",
    projects: 1,
    initials: "SD",
  },
];

const Team = () => {
  return (
    <section className="team-page">
      <div className="page-heading">
        <div>
          <h1>Team Members</h1>
          <p>Manage your workspace team and their responsibilities.</p>
        </div>

        <button className="primary-btn">
          <Plus size={17} />
          Add Member
        </button>
      </div>

      <div className="team-summary">
        <div className="team-summary-card">
          <p>Total Members</p>
          <h2>{teamMembers.length}</h2>
        </div>

        <div className="team-summary-card">
          <p>Active Projects</p>
          <h2>12</h2>
        </div>

        <div className="team-summary-card">
          <p>Workspace Role</p>
          <h2>Admin</h2>
        </div>
      </div>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <div className="team-card" key={member.id}>
            <div className="team-card-header">
              <div className="team-avatar">
                {member.initials}
              </div>

              <span className="team-status">Active</span>
            </div>

            <h3>{member.name}</h3>
            <p className="team-role">{member.role}</p>

            <div className="team-details">
              <div>
                <Mail size={15} />
                <span>{member.email}</span>
              </div>

              <div>
                <Briefcase size={15} />
                <span>
                  {member.projects} Assigned Projects
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;