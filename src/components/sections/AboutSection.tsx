
import {
    BriefcaseBusiness,
    ChartNoAxesCombined,
    Cloud,
    Code2,
    GraduationCap,
    Lightbulb,
    Rocket,
    Users,
} from "lucide-react";
import aboutPortrait from "../../assets/images/portrait_1_arms_crossed.webp";
import "./AboutSection.css";

const focusAreas = [
    { label: "Full-Stack Development", icon: Code2 },
    { label: "Data Analytics", icon: ChartNoAxesCombined },
    { label: "Cloud Technologies", icon: Cloud },
    { label: "Problem Solving", icon: Lightbulb },
    { label: "Team Collaboration", icon: Users },
    { label: "Continuous Learning", icon: Rocket },
];

const technologies = [
    "C#",
    ".NET",
    "React",
    "TypeScript",
    "JavaScript",
    "SQL",
    "Python",
    "Azure",
];

function AboutSection() {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="about-main">
                    {/* PROFILE VISUAL */}

                    
<div className="about-visual">
  <div className="about-visual-circle" />
  <div className="about-visual-dots" />

  <div className="about-portrait">
    <img
      src={aboutPortrait}
      alt="Justine standing with arms crossed"
    />
  </div>

  <div className="about-code-badge">
    <Code2 size={27} strokeWidth={2.5} />
  </div>
</div>



                    {/* INTRODUCTION */}
                    <div className="about-introduction">
                        <div className="about-eyebrow">
                            <span className="about-eyebrow-dot" />
                            ABOUT ME
                        </div>

                        <h2>
                            Hi, I'm Justine.
                            <br />
                            A Software Engineer
                            <br />
                            who builds <span>solutions.</span>
                        </h2>

                        <p className="about-description">
                            I'm an Information Technology graduate majoring in Business
                            Analytics with professional experience as an Associate
                            Software Engineer. I enjoy building reliable, scalable, and
                            user-friendly applications using modern technologies.
                        </p>

                        <p className="about-description">
                            My experience includes backend and frontend development,
                            database integration, RESTful APIs, and exploring AI-powered
                            application features. I value problem solving, collaboration,
                            and continuous learning.
                        </p>

                        <div className="about-focus-grid">
                            {focusAreas.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div className="about-focus-item" key={item.label}>
                                        <Icon size={19} />
                                        <span>{item.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* EDUCATION AND EXPERIENCE */}
                    <aside className="about-details-card">
                        <div className="about-detail">
                            <div className="about-detail-heading">
                                <GraduationCap size={25} />
                                <h3>Education</h3>
                            </div>

                            <h4>BS Information Technology</h4>
                            <p>Major in Business Analytics</p>
                            <p>Batangas State University</p>
                        </div>

                        <div className="about-detail-divider" />

                        <div className="about-detail">
                            <div className="about-detail-heading">
                                <BriefcaseBusiness size={23} />
                                <h3>Professional Experience</h3>
                            </div>

                            <h4>Associate Software Engineer</h4>
                            <p>Accenture Inc. — BGC, Taguig</p>
                            <span className="about-date-pill">
                                January 2023 – February 2026
                            </span>
                        </div>

                        <div className="about-detail-divider" />

                        <div className="about-detail">
                            <div className="about-detail-heading">
                                <Code2 size={23} />
                                <h3>Technical Focus</h3>
                            </div>

                            <p>
                                Modern web development, data-driven applications,
                                backend systems, and cloud technologies.
                            </p>

                            <div className="about-tech-list">
                                {technologies.map((technology) => (
                                    <span key={technology}>{technology}</span>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>

                {/* CAREER JOURNEY */}
                <div className="about-journey">
                    <div className="about-journey-heading">
                        <span />
                        <h3>My Career Journey</h3>
                    </div>

                    <div className="about-timeline">
                        <div className="about-timeline-item">
                            <div className="about-timeline-icon">
                                <GraduationCap size={23} />
                            </div>

                            <div>
                                <span className="about-timeline-label">Education</span>
                                <h4>Information Technology</h4>
                                <p>Batangas State University</p>
                            </div>
                        </div>

                        <div className="about-timeline-item">
                            <div className="about-timeline-icon">
                                <BriefcaseBusiness size={22} />
                            </div>

                            <div>
                                <span className="about-timeline-label">January 2023 – February 2026</span>
                                <h4>Associate Software Engineer</h4>
                                <p>Accenture Inc.</p>
                            </div>
                        </div>

                        <div className="about-timeline-item">
                            <div className="about-timeline-icon">
                                <Rocket size={22} />
                            </div>

                            <div>
                                <span className="about-timeline-label">Current Focus</span>
                                <h4>Building Better Solutions</h4>
                                <p>Continuing to grow as a software engineer</p>
                            </div>
                        </div>
                    </div>

                    <div className="about-journey-cta">
                        <Rocket size={28} />
                        <div>
                            <h4>Let's build something great together.</h4>
                            <p>Open to new software development opportunities.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;
