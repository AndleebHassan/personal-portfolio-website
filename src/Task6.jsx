import { useState } from "react";
import profilePic from "./assets/profile.jpg";

function Task6() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">

        <h2 className="logo">Andleeb.</h2>

        {/* Hamburger Button */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <ul className={menuOpen ? "nav-links open" : "nav-links"}>

          <li>
            <a href="#home" onClick={closeMenu}>Home</a>
          </li>

          <li>
            <a href="#about" onClick={closeMenu}>About</a>
          </li>

          <li>
            <a href="#skills" onClick={closeMenu}>Skills</a>
          </li>

          <li>
            <a href="#projects" onClick={closeMenu}>Projects</a>
          </li>

          <li>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </li>

        </ul>

        <a href="#contact" className="nav-btn" onClick={closeMenu}>
          Let's Talk
        </a>

      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hello, I'm <span>Andleeb Hassan</span>
          </h1>

          <h2>React Developer & Data Science Enthusiast</h2>

          <p className="description">
            I am a Computer Science graduate with an interest in React
            Development and Data Science. I build responsive web applications
            and create clean, user-friendly digital experiences.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              View My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

          </div>

        </div>

        <div className="hero-image">

          <div className="image-circle">
            <img src={profilePic} alt="Andleeb Hassan" />
          </div>

          <div className="floating-card">
            ✨ Creative Mind
          </div>

        </div>

      </section>

      {/* About Section */}
      <section className="about" id="about">

        <div className="about-content">

          <p className="section-tag">GET TO KNOW ME</p>

          <h2>About <span>Me</span></h2>

          <p>
            I am a Computer Science graduate passionate about web development
            and Data Science. I enjoy learning new technologies and creating
            useful, responsive applications.
          </p>

          <p>
            My goal is to improve my technical skills and build creative
            solutions through programming.
          </p>

        </div>

      </section>

      {/* Skills Section */}
      <section className="skills" id="skills">

        <p className="section-tag">WHAT I KNOW</p>

        <h2>My <span>Skills</span></h2>

        <div className="skills-container">

          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">C++</div>
          <div className="skill-card">SQL</div>
          <div className="skill-card">Power BI</div>

        </div>

      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">

        <p className="section-tag">MY RECENT WORK</p>

        <h2>My <span>Projects</span></h2>

        <div className="projects-container">

          <div className="project-card">
            <h3>Sentiment Analysis</h3>
            <p>
              A project that analyzes YouTube comments and identifies
              positive, negative, and neutral opinions.
            </p>
          </div>

          <div className="project-card">
            <h3>SMS Spam Detection</h3>
            <p>
              A machine learning application that identifies spam and
              normal text messages.
            </p>
          </div>

          <div className="project-card">
            <h3>House Price Prediction</h3>
            <p>
              A machine learning project that predicts house prices
              using different features.
            </p>
          </div>

        </div>

      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">

        <p className="section-tag">LET'S CONNECT</p>

        <h2>Contact <span>Me</span></h2>

        <p>
          Have a project or opportunity in mind? Feel free to contact me.
        </p>

        <a href="mailto:andleeb@example.com" className="contact-btn">
          Send Email
        </a>

      </section>

      {/* Footer */}
      <footer className="footer">

        <a href="#home" className="back-to-top">
          ↑ Back to Top
        </a>

        <p>© 2026 Andleeb Hassan. All Rights Reserved.</p>

      </footer>

    </div>
  );
}

export default Task6;