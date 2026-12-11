
import { useLocation } from "react-router-dom";

const pageNames = {
  "/dashboard": "Dashboard",
  "/courses": "My Courses",
  "/tasks": "Tasks",
  "/settings": "Profile & Settings",
};

function Navbar() {
  const location = useLocation();

  const title =
    location.pathname === "/tasks/create"
      ? "New Task"
      : location.pathname === "/tasks/manage"
        ? "Manage Tasks"
        : location.pathname.startsWith("/courses/")
          ? "Course Details"
          : location.pathname.startsWith("/tasks/")
            ? "Task Details"
            : pageNames[location.pathname] || "Campus Flow";

  const subtitle =
    location.pathname === "/dashboard"
      ? "Keep going, you're doing great!"
      : location.pathname === "/courses"
        ? "Manage your courses and view details"
        : location.pathname === "/tasks/create"
          ? "Create and organize your tasks"
          : location.pathname === "/tasks/manage"
            ? "Create and edit your tasks"
            : "Stay organized and keep making progress";

  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <span>⌕</span>
          <span>Campus Flow</span>
        </div>

        <button
          className="icon-button"
          type="button"
          aria-label="Notifications"
        >
          ♧<i />
        </button>

        <div className="user-avatar" title="Student profile">
          S
        </div>
      </div>
    </header>
  );
}

export default Navbar;
