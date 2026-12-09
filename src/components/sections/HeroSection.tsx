import {
  ArrowDown,
  ArrowRight,
  Cloud,
  Code2,
  Database,
  Download,
} from "lucide-react";
import "./HeroSection.css";

import heroPortrait from "../../assets/images/portrait_2_holding_laptop.webp";

const technologies = [
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "ts" },
  { name: ".NET", icon: "dotnet" },
  { name: "SQL", icon: "sql" },
  { name: "Azure", icon: "azure" },
];

function HeroSection() {
  return (
    <main className="hero-page" id="home">
      {/* Hero Content */}
      <section className="hero-container">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <h1>
            Hi, I'm Justine.
            <br />
            I build <span className="highlight-text">digital</span>
            <br />
            experiences.
          </h1>

          <p className="hero-description">
            Associate Software Engineer focused on building
            reliable, user-friendly applications with modern
            web technologies.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work
              <ArrowRight size={20} />
            </a>

            <a
              href="/resume.pdf"
              className="secondary-button"
              download
            >
              <Download size={19} />
              Download CV
            </a>
          </div>

          {/* Technology Stack */}
          <div className="technology-stack">
            {technologies.map((technology) => (
              <div className="technology-item" key={technology.name}>
                {technology.icon === "sql" ? (
                  <Database size={19} />
                ) : technology.icon === "azure" ? (
                  <Cloud size={19} />
                ) : technology.icon === "dotnet" ? (
                  <span className="dotnet-icon">.NET</span>
                ) : technology.icon === "ts" ? (
                  <span className="typescript-icon">TS</span>
                ) : (
                  <Code2 size={19} />
                )}

                <span>{technology.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Illustration */}
        <div className="hero-visual">
          <div className="visual-circle" />
          <div className="visual-dots" />

          <div className="code-window">
            <div className="window-controls">
              <span />
              <span />
              <span />
            </div>

            <div className="code-editor">
              <div className="editor-sidebar">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="code-lines">
                {[1, 2, 3, 4, 5, 6].map((line) => (
                  <div className="code-line" key={line}>
                    <span className="line-number">{line}</span>
                    <span className={`line-code line-${line}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>

 <img
            src={heroPortrait}
            alt="Justine holding a laptop"
            className="hero-portrait"
          />

          <div className="developer-card">
            <div className="developer-card-icon">
              <Code2 size={38} strokeWidth={2.5} />
            </div>

            <div className="developer-card-content">
              <h3>SOFTWARE ENGINEERING</h3>
              <p>Build · Innovate · Grow</p>
            </div>
          </div>

          <div className="visual-layers">
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      {/* Bottom Information */}
      <footer className="hero-footer">
        <div className="scroll-indicator">
          <ArrowDown size={17} />
          <span>SCROLL TO EXPLORE</span>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/justine-paul-adan"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.2 4.8 18.2 5 18.2 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/justine-paul-adan"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <span className="linkedin-text">in</span>
          </a>
        </div>
      </footer>
    </main>
  );
}

export default HeroSection;
