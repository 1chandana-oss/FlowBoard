
import { Search, Bell, ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="breadcrumb">
        Workspace / <span>Dashboard</span>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
          <span className="shortcut">⌘ K</span>
        </div>

        <button className="icon-button">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="avatar">C</div>
          <div className="profile-info">
            <strong>Chandana</strong>
            <span>Workspace Admin</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
