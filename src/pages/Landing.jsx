
// import { Link } from "react-router-dom";
import "../styles/Landing.css";

function Landing() {
  return (
    <div className="landing-page">

      {/* Navbar */}
      <nav className="landing-navbar">
        <a href="#home" className="landing-logo">
          <span className="logo-icon">C</span>
          <span>Campus<span>Flow</span></span>
        </a>

        <div className="landing-nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#why-campus">Why Campus Flow</a>
          <a href="#contact">Contact</a>
        </div>

        {/* <div className="landing-nav-actions">
          <Link to="/login" className="nav-login">Log In</Link>
          <Link to="/signup" className="nav-signup">Sign Up Free</Link>
        </div> */}
      </nav>

      {/* Hero */}
      <section className="landing-hero" id="home">
        <div className="hero-content">
          <span className="hero-label">
            <span></span> A FRESH START FOR YOUR STUDENT LIFE
          </span>

          <h1>
            Make your
            <br />
            semester <span>count.</span>
          </h1>

          <p>
            University life comes with a lot to keep up with.
            Campus Flow brings a little more clarity to your
            academic journey, so you can focus on what matters.
          </p>

          <div className="hero-buttons">
            {/* <Link to="/signup" className="primary-hero-btn">
              Get Started for Free <span>→</span>
            </Link> */}

            <a href="#about" className="secondary-hero-btn">
              Discover Campus Flow
            </a>
          </div>

          <div className="hero-note">
            <span className="hero-note-line"></span>
            Your academic life, with a little more breathing room.
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=85"
            alt="University students studying together"
            className="hero-image"
          />

          <div className="hero-image-shade"></div>

          <div className="hero-floating-card floating-card-top">
            <span className="floating-icon">✦</span>
            <div>
              <strong>A clearer mind</strong>
              <small>Less academic clutter</small>
            </div>
          </div>

          <div className="hero-floating-card floating-card-bottom">
            <span className="floating-check">✓</span>
            <div>
              <strong>One step at a time.</strong>
              <small>You've got this!</small>
            </div>
          </div>

          <div className="hero-image-caption">
            <span>MAKE ROOM FOR</span>
            <strong>your next big thing.</strong>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="landing-about" id="about">
        <div className="about-heading">
          <span className="section-label">A LITTLE MORE CLARITY</span>
          <h2>
            Student life is busy.
            <br />
            <em>Getting organized shouldn't be.</em>
          </h2>
        </div>

        <div className="about-content">
          <p className="about-main-text">
            Between lectures, assignments, projects, and everything
            else, it's easy to feel like there is always something
            you might be forgetting.
          </p>

          <div className="about-divider"></div>

          <p className="about-secondary-text">
            That's where Campus Flow comes in. A dedicated space
            designed to make your academic routine feel simpler,
            more manageable, and a little less overwhelming.
          </p>
        </div>
      </section>

      {/* Why Campus Flow */}
      <section className="landing-why" id="why-campus">
        <div className="why-heading">
          <div>
            <span className="section-label">WHY CAMPUS FLOW</span>
            <h2>
              A better feeling
              <br />
              about your <em>semester.</em>
            </h2>
          </div>

          <p>
            It's not about doing more.
            It's about making your university days feel more in control.
          </p>
        </div>

        <div className="why-grid">
          <article className="why-card why-card-main">
            <span className="why-number">01</span>
            <div className="why-card-icon">✳</div>
            <h3>Less mental clutter</h3>
            <p>
              Spend less energy remembering everything
              and more energy actually doing it.
            </p>
            <span className="why-card-decoration">Breathe easier.</span>
          </article>

          <article className="why-card">
            <span className="why-number">02</span>
            <div className="why-card-icon coral-icon">↗</div>
            <h3>More intentional days</h3>
            <p>
              Approach your academic responsibilities
              with a clearer sense of direction.
            </p>
          </article>

          <article className="why-card">
            <span className="why-number">03</span>
            <div className="why-card-icon sand-icon">✧</div>
            <h3>Your own rhythm</h3>
            <p>
              Build a routine that works with your
              schedule, priorities, and pace.
            </p>
          </article>
        </div>
      </section>

      {/* Experience */}
      <section className="landing-experience">
        <div className="experience-image">
          <img
            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1000&q=85"
            alt="Students enjoying their university experience"
          />
        </div>

        <div className="experience-content">
          <span className="section-label">MADE FOR REAL STUDENT LIFE</span>
          <h2>
            More time for
            <br />
            <em>the things that matter.</em>
          </h2>

          <p>
            Your university experience is about more than deadlines.
            It's about learning, trying new things, working with
            people, and making memories along the way.
          </p>

          <p>
            Campus Flow helps make the everyday academic side
            feel easier, leaving you more room to enjoy the journey.
          </p>

          {/* <Link to="/signup" className="experience-link">
            Start your journey <span>→</span>
          </Link> */}
        </div>
      </section>

      {/* How to start */}
      <section className="landing-start">
        <div className="start-heading">
          <span className="section-label">YOUR FIRST STEPS</span>
          <h2>
            Ready when <em>you are.</em>
          </h2>
          <p>
            Getting started is simple. Your next semester can feel
            a little more organized from day one.
          </p>
        </div>

        <div className="start-steps">
          <div className="start-step">
            <span className="start-step-number">01</span>
            <div>
              <h3>Join Campus Flow</h3>
              <p>Create your account and set up your student profile.</p>
            </div>
            <span className="start-arrow">↗</span>
          </div>

          <div className="start-step">
            <span className="start-step-number">02</span>
            <div>
              <h3>Make it yours</h3>
              <p>Bring your academic life into your own workspace.</p>
            </div>
            <span className="start-arrow">↗</span>
          </div>

          <div className="start-step">
            <span className="start-step-number">03</span>
            <div>
              <h3>Find your flow</h3>
              <p>Build a routine that helps you move forward.</p>
            </div>
            <span className="start-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="landing-cta">
        <div className="cta-decoration">✳</div>
        <span>YOUR SEMESTER, YOUR WAY</span>
        <h2>
          A little more organized.
          <br />
          A lot more room to grow.
        </h2>
        <p>
          Make your academic journey feel more manageable with Campus Flow.
        </p>
        {/* <Link to="/signup" className="cta-button">
          Create Your Free Account <span>→</span>
        </Link> */}
      </section>

      {/* Footer */}
      <footer className="landing-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="landing-logo">
              <span className="logo-icon">C</span>
              <span>Campus<span>Flow</span></span>
            </a>

            <p>
              A calmer, clearer way to manage your academic journey.
              Made for students, and everything that comes with student life.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#why-campus">Why Campus Flow</a>
          </div>

          <div className="footer-links">
            <h4>Your Account</h4>
            {/* <Link to="/login">Log In</Link>
            <Link to="/signup">Create Account</Link> */}
          </div>

          <div className="footer-links">
            <h4>Get in Touch</h4>
            <a href="mailto:campusflow@example.com">Email Us</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Campus Flow. All rights reserved.</span>
          <span>Made for students, with purpose.</span>
        </div>
      </footer>

    </div>
  );
}

export default Landing;
