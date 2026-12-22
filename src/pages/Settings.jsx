import { useState, useEffect } from "react";
import { User, Bell, Palette, Shield } from "lucide-react";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("flowboard-theme") === "dark";
  });

  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", darkMode);

    localStorage.setItem(
      "flowboard-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <section className="settings-page">
      <div className="page-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and workspace preferences.</p>
        </div>
      </div>

      <div className="settings-container">
        <div className="settings-section">
          <div className="settings-section-heading">
            <User size={19} />
            <h3>Profile Settings</h3>
          </div>

          <div className="settings-profile">
            <div className="settings-avatar">CD</div>

            <div>
              <h4>Chandana</h4>
              <p>Workspace Admin</p>
            </div>
          </div>

          <div className="settings-field">
            <label>Full Name</label>
            <input type="text" defaultValue="Chandana" />
          </div>

          <div className="settings-field">
            <label>Email Address</label>
            <input
              type="email"
              defaultValue="chandana@example.com"
            />
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-heading">
            <Bell size={19} />
            <h3>Notifications</h3>
          </div>

          <div className="settings-option">
            <div>
              <h4>Email Notifications</h4>
              <p>Receive updates about your tasks and projects.</p>
            </div>

            <label className="settings-toggle">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) =>
                  setNotifications(e.target.checked)
                }
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-heading">
            <Palette size={19} />
            <h3>Appearance</h3>
          </div>

          <div className="settings-option">
            <div>
              <h4>Dark Mode</h4>
              <p>Switch between light and dark appearance.</p>
            </div>

            <label className="settings-toggle">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-heading">
            <Shield size={19} />
            <h3>Workspace</h3>
          </div>

          <div className="settings-field">
            <label>Workspace Name</label>
            <input type="text" defaultValue="FlowBoard Workspace" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Settings;