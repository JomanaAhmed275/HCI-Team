
import { useLocation } from "react-router-dom";
import { useUser } from "../context/UserContext";

const pageNames = {
  "/dashboard": "Dashboard",
  "/courses": "My Courses",
  "/tasks": "Tasks",
  "/profile": "Profile",
  "/create-account": "Create Account",
};

function Navbar() {
  const location = useLocation();
  const { currentUser } = useUser();

  const title =
    location.pathname === "/tasks/create"
      ? "New Task"
      : location.pathname === "/tasks/manage"
        ? "Manage Tasks"
        : location.pathname === "/courses/new"
          ? "Add New Course"
          : location.pathname.startsWith("/courses/") &&
              location.pathname.endsWith("/edit")
            ? "Edit Course"
            : location.pathname.startsWith("/courses/")
              ? "Course Details"
              : location.pathname.startsWith("/tasks/")
                ? "Task Details"
                : pageNames[location.pathname] || "Campus Flow";

  const subtitles = {
    "/dashboard": "Keep going, you're doing great!",
    "/courses": "Manage your courses and view details",
    "/tasks": "Manage and organize your tasks",
    "/tasks/create": "Create and organize your tasks",
    "/tasks/manage": "Create and edit your tasks",
    "/profile": "Manage your profile",
    "/create-account": "Create a new student account",
  };

  const subtitle = subtitles[location.pathname];

  const userInitial =
    currentUser?.fullName?.trim().charAt(0).toUpperCase() || "S";

  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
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

        <div
          className="user-avatar"
          title={currentUser?.fullName || "Student profile"}
        >
          {userInitial}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
