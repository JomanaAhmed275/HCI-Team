
import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
import "../styles/Settings.css";

function Settings() {
//   const navigate = useNavigate();

  const [theme, setTheme] = useState(
    localStorage.getItem("campus-flow-theme") || "light"
  );

  const [taskReminders, setTaskReminders] = useState(
    localStorage.getItem("taskReminders") !== "false"
  );

  const [deadlineAlerts, setDeadlineAlerts] = useState(
    localStorage.getItem("deadlineAlerts") !== "false"
  );

  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "English"
  );

  const [dateFormat, setDateFormat] = useState(
    localStorage.getItem("dateFormat") || "DD/MM/YYYY"
  );

  const [startOfWeek, setStartOfWeek] = useState(
    localStorage.getItem("startOfWeek") || "Saturday"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("campus-flow-theme", theme);
  }, [theme]);
  

  useEffect(() => {
    localStorage.setItem("taskReminders", taskReminders);
    localStorage.setItem("deadlineAlerts", deadlineAlerts);
    localStorage.setItem("language", language);
    localStorage.setItem("dateFormat", dateFormat);
    localStorage.setItem("startOfWeek", startOfWeek);
  }, [taskReminders, deadlineAlerts, language, dateFormat, startOfWeek]);

  return (
    <div className="settings-page">

      <div className="settings-header">
        <div>
          {/* <h1>Settings</h1> */}
          <p style={{marginBottom:"20px"}}>Manage your preferences and customize your experience.</p>
        </div>
      </div>

      <div className="settings-content">

        {/* Appearance */}
        <section className="settings-card">
          <div className="settings-section-title">
            <div className="settings-icon">◐</div>
            <div>
              <h2>Appearance</h2>
              <p>Customize how Campus Flow looks.</p>
            </div>
          </div>

          <div className="settings-option">
            <div>
              <h3>Dark Mode</h3>
              <p>Switch between light and dark themes.</p>
            </div>

            <button
              className={`settings-switch ${theme === "dark" ? "active" : ""}`}
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label="Toggle dark mode"
              aria-pressed={theme === "dark"}
            >
              <span></span>
            </button>
          </div>
        </section>

        {/* Notifications */}
        <section className="settings-card">
          <div className="settings-section-title">
            <div className="settings-icon">♧</div>
            <div>
              <h2>Notifications</h2>
              <p>Choose which reminders you want to receive.</p>
            </div>
          </div>

          <div className="settings-option">
            <div>
              <h3>Task Reminders</h3>
              <p>Reminders about your pending tasks.</p>
            </div>

            <button
              className={`settings-switch ${taskReminders ? "active" : ""}`}
              onClick={() => setTaskReminders(!taskReminders)}
              aria-label="Toggle task reminders"
              aria-pressed={taskReminders}
            >
              <span></span>
            </button>
          </div>

          <div className="settings-option">
            <div>
              <h3>Deadline Alerts</h3>
              <p>Stay updated about upcoming deadlines.</p>
            </div>

            <button
              className={`settings-switch ${deadlineAlerts ? "active" : ""}`}
              onClick={() => setDeadlineAlerts(!deadlineAlerts)}
              aria-label="Toggle deadline alerts"
              aria-pressed={deadlineAlerts}
            >
              <span></span>
            </button>
          </div>
        </section>

        {/* General Preferences */}
        <section className="settings-card">
          <div className="settings-section-title">
            <div className="settings-icon">⚙</div>
            <div>
              <h2>General Preferences</h2>
              <p>Customize your application preferences.</p>
            </div>
          </div>

          <div className="settings-option">
            <div>
              <h3>Language</h3>
              <p>Select your preferred application language.</p>
            </div>

            <select
              className="settings-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Arabic">Arabic</option>
            </select>
          </div>

          <div className="settings-option">
            <div>
              <h3>Date Format</h3>
              <p>Choose how dates are displayed.</p>
            </div>

            <select
              className="settings-select"
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>

          <div className="settings-option">
            <div>
              <h3>Start of Week</h3>
              <p>Choose the first day of your week.</p>
            </div>

            <select
              className="settings-select"
              value={startOfWeek}
              onChange={(e) => setStartOfWeek(e.target.value)}
            >
              <option value="Saturday">Saturday</option>
              <option value="Sunday">Sunday</option>
              <option value="Monday">Monday</option>
            </select>
          </div>
        </section>

        {/* Account */}
        <section className="settings-card">
          <div className="settings-section-title">
            <div className="settings-icon">♙</div>
            <div>
              <h2>Account</h2>
              <p>Manage your personal account information.</p>
            </div>
          </div>

          <div className="settings-option">
            <div>
              <h3>Profile Information</h3>
              <p>Update your name, email and personal details.</p>
            </div>

            {/* <button
              className="settings-profile-btn"
              onClick={() => navigate("/profile")}
            >
              Edit Profile
            </button> */}
          </div>
        </section>

      </div>
    </div>
  );
}

export default Settings;
