import { useState } from "react";

import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  CalendarDays,
  ChartNoAxesCombined,
  Users,
  Settings,
  CircleHelp,
  Layers,
  Menu,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "My Tasks", icon: CheckSquare, path: "/tasks" },
    { name: "Projects", icon: FolderKanban, path: "/projects" },
    { name: "Calendar", icon: CalendarDays, path: "/calendar" },
    { name: "Analytics", icon: ChartNoAxesCombined, path: "/analytics" },
    { name: "Kanban Board", icon: Layers, path: "/kanban" },
  ];

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      <button
        className="mobile-menu-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="logo">
          <Layers size={25} />
          <h2>FlowBoard</h2>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                to={item.path}
                key={item.name}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
                end={item.path === "/"}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <NavLink
            to="/team"
            className="nav-item"
            onClick={closeSidebar}
          >
            <Users size={19} />
            <span>Team</span>
          </NavLink>

          <NavLink
            to="/settings"
            className="nav-item"
            onClick={closeSidebar}
          >
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>

          <a href="#" className="nav-item">
            <CircleHelp size={19} />
            <span>Help & Support</span>
          </a>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;