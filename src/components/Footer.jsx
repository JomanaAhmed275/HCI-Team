
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-illustration">
        <svg viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 128H345" stroke="currentColor" strokeWidth="1.5" opacity=".25"/>
          <path d="M75 115V63C75 56 82 52 90 54L163 70V121L90 105C82 103 75 107 75 115Z" fill="#DDF0EF" stroke="#3E9297" strokeWidth="2"/>
          <path d="M163 70L236 54C244 52 251 56 251 63V115C251 107 244 103 236 105L163 121V70Z" fill="#BBDDDC" stroke="#3E9297" strokeWidth="2"/>
          <path d="M163 70V121" stroke="#3E9297" strokeWidth="2"/>
          <path d="M91 70L145 82M91 84L145 96M91 98L145 110" stroke="#3E9297" strokeWidth="2" strokeLinecap="round" opacity=".65"/>
          <path d="M181 82L235 70M181 96L235 84M181 110L235 98" stroke="#3E9297" strokeWidth="2" strokeLinecap="round" opacity=".65"/>
          <path d="M188 41L222 20L258 37L224 58L188 41Z" fill="#176773"/>
          <path d="M222 20V42" stroke="#176773" strokeWidth="2"/>
          <path d="M258 37V59" stroke="#176773" strokeWidth="2"/>
          <path d="M252 59C252 65 264 65 264 59" stroke="#176773" strokeWidth="2" strokeLinecap="round"/>
          <path d="M276 95L303 45L317 52L290 102L276 95Z" fill="#F28BA8"/>
          <path d="M276 95L273 110L290 102" fill="#E7C8A8"/>
          <path d="M273 110L279 105" stroke="#526777" strokeWidth="1.5"/>
          <path d="M47 82C39 65 45 52 57 47C69 57 67 72 47 82Z" fill="#3E9297" opacity=".75"/>
          <path d="M47 82C50 67 55 58 57 47" stroke="#176773" strokeWidth="1.5"/>
          <path d="M43 100C27 87 27 75 35 68C50 77 52 89 43 100Z" fill="#9BC8B8"/>
          <path d="M43 100L35 68" stroke="#176773" strokeWidth="1.5"/>
          <path d="M307 23L311 13M320 34L331 31M291 29L284 21" stroke="#F28BA8" strokeWidth="2" strokeLinecap="round"/>
        </svg>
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
