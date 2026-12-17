
import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "⌂" },
  { to: "/courses", label: "Courses", icon: "▣" },
  { to: "/tasks", label: "Tasks", icon: "✓" },
  { to: "/profile", label: "Profile", icon: "♙" },
  { to: "/create-account", label: "Create Account", icon: "+" },

];

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/dashboard" className="brand">
        <div className="brand-cap">🎓</div>
        <h2>Campus Flow</h2>
        <span>Study · Plan · Achieve</span>
      </NavLink>

      <nav className="side-nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            <span className="nav-icon">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        {/* <NavLink
          to="/create-account"
          className={({ isActive }) =>
            `nav-link ${isActive ? "active" : ""}`
          }
        >
          <span className="nav-icon">＋</span>
          <span>Create Account</span>
        </NavLink> */}

        <NavLink to="/dashboard" className="nav-link logout-link">
  <span className="nav-icon ">
    <i className="bi bi-trash3"></i>
  </span>
  <span>Delete Account</span>
</NavLink>

        <small>© 2026 Campus Flow</small>
      </div>
    </aside>
  );
}

export default Sidebar;
