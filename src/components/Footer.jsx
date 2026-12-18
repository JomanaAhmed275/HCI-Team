
import "../styles/Footer.css";
import courses from '../assets/courses.png'

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-illustration">
        <img src={courses} />
        
      </div>

      <div className="footer-main">
        <div className="footer-brand">
          <h3>Campus<span>Flow</span></h3>
          <p>Learn with purpose. Stay organized. Move forward.</p>
          <span className="footer-tagline">YOUR SPACE TO GROW.</span>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <a href="/dashboard">Dashboard</a>
          <a href="/courses">My Courses</a>
          <a href="/tasks">My Tasks</a>
        </div>

        <div className="footer-column">
          <h4>HERE TO HELP</h4>
          <p>Need help with something?</p>
          <a href="mailto:support@campusflow.com">
            Contact Support <span>↗</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Campus Flow. All rights reserved.</span>
        <span>Made for a better learning experience.</span>
      </div>
    </footer>
  );
}

export default Footer;
