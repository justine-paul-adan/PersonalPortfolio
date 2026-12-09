
import { ArrowUpRight } from "lucide-react";
import "./ProjectsSection.css";

const projects = [
    {
        id: 1,
        category: "FULL-STACK WEB APPLICATION",
        title: "Dobol John Lomi House",
        description:
            "A web-based ordering system with product management, shopping cart, purchasing, and order workflows.",
        technologies: ["React.js", "JavaScript", "ASP.NET", "SQL Server"],
        status: "Completed",
        preview: "ordering",
        image: "https://res.cloudinary.com/sairgcf8/image/upload/v1796791356/Screenshot_2026-12-09_124214.png",
        liveUrl: "https://doboljohnslomihouse.pages.dev/",
    },
    {
        id: 2,
        category: "FINANCIAL APPLICATION",
        title: "Bankify",
        description:
            "A banking application focused on account management, transaction records, and role-based access.",
        technologies: ["React", "TypeScript", "ASP.NET Core", "SQL Server"],
        status: "In Progress",
        preview: "banking",
        liveUrl: "",
        image: ""
    },
    {
        id: 3,
        category: "BUSINESS MANAGEMENT SYSTEM",
        title: "Amore Inventory System",
        description:
            "A proposed inventory and sales management system for motorcycle parts, with stock monitoring and business reporting.",
        technologies: ["React", ".NET", "SQL Server"],
        status: "In Progress",
        preview: "inventory",
        liveUrl: "",
        image: ""
    },
];

import { useState } from "react";

function ProjectImage({
    image,
    title,
}: {
    image?: string;
    title: string;
}) {
    const [hasError, setHasError] = useState(false);

    if (!image || hasError) {
        return (
            <div className="project-image-placeholder">
                <span className="placeholder-mark">✳</span>
                <strong>{title}</strong>
                <span>PROJECT PREVIEW</span>
            </div>
        );
    }

    return (
        <img
            className="project-image"
            src={image}
            alt={`${title} project screenshot`}
            onError={() => setHasError(true)}
        />
    );
}


function ProjectsSection() {
    return (
        <section className="projects-section" id="projects">
            <div className="projects-container">
                <div className="projects-heading">
                    <div>
                        <span className="projects-eyebrow">
                            <span />
                            SELECTED WORK
                        </span>

                        <h2>
                            Projects &amp;
                            <br />
                            <span>real-world solutions.</span>
                        </h2>
                    </div>

                    <p>
                        A selection of applications and solutions built with modern
                        technologies to solve practical problems.
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <article className="project-card" key={project.id}>
                            <div className="project-preview">
                                <ProjectImage image={project.image} title={project.title} />
                            </div>

                            <div className="project-card-content">
                                <div className="project-card-meta">
                                    <span>{project.category}</span>
                                    <span className={`project-status status-${project.status.toLowerCase().replace(" ", "-")}`}>
                                        {project.status}
                                    </span>
                                </div>

                                <h3>{project.title}</h3>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                <div className="project-card-bottom">
                                    <div className="project-technologies">
                                        {project.technologies.map((technology) => (
                                            <span key={technology}>{technology}</span>
                                        ))}
                                    </div>

                                    {project.liveUrl ? (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-arrow"
                                            aria-label={`View ${project.title}`}
                                            title="View project"
                                        >
                                            <ArrowUpRight size={24} />
                                        </a>
                                    ) : (
                                        <span
                                            className="project-arrow disabled"
                                            title="Project link not available"
                                            aria-disabled="true"
                                        >
                                            <ArrowUpRight size={24} />
                                        </span>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="projects-footer">
                    <span />
                    <p>
                        Designed to solve practical problems through thoughtful engineering.
                    </p>
                    <span />
                </div>
            </div>
        </section>
    );
}

export default ProjectsSection;
