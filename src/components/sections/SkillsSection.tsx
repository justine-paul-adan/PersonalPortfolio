import "./SkillsSection.css";

const skills = [
    { name: "C#", mark: "C#", style: "csharp", progress: 80 },
    { name: "JavaScript", mark: "JS", style: "javascript", progress: 60 },
    { name: ".NET", mark: "NE", style: "dotnet", progress: 80 },
    { name: "React.js", mark: "⚛", style: "react", progress: 70 },
    { name: "REST APIs", mark: "API", style: "api", progress: 80 },
    { name: "TypeScript", mark: "TS", style: "typescript", progress: 75 },
    { name: "SQL Server", mark: "DB", style: "sql", progress: 75 },
    { name: "Python", mark: "PY", style: "python", progress: 60 },
    { name: "Azure OpenAI", mark: "AI", style: "azure", progress: 80 },
    { name: "Playwright", mark: "PW", style: "playwright", progress: 45 },
];

const highlights = [
    { icon: "</>", value: "3+", label: "Years Experience" },
    { icon: "▦", value: "2+", label: "Projects Completed" },
    { icon: "✓", value: "AZ-900", label: "Azure Fundamentals" },
    { icon: "✦", value: "Full-Stack", label: "Development Focus" },
];

const tools = [
    { name: "VS Code", mark: "V", style: "vscode" },
    { name: "Visual Studio", mark: "VS", style: "visualstudio" },
    { name: "GitHub", mark: "GH", style: "github" },
    { name: "Microsoft Azure", mark: "A", style: "azure" },
    { name: "Postman", mark: "PM", style: "postman" },
    { name: "Copilot", mark: "CP", style: "copilot" },
];

function SkillsSection() {
    return (
        <section className="skills-section" id="skills">
            <div className="skills-container">
                <div className="skills-main">
                    <div className="skills-intro">
                        <span className="skills-eyebrow">
                            <span className="skills-eyebrow-dot" />
                            MY SKILLS
                        </span>

                        <h2>
                            Technical Skills
                            <br />
                            <span>&amp; <strong>Expertise</strong></span>
                        </h2>

                        <p className="skills-intro-description">
                            I have a strong foundation in modern technologies and frameworks,
                            with hands-on experience in building web applications, APIs, and
                            AI-powered solutions.
                        </p>

                        <div className="skills-highlights">
                            {highlights.map((item) => (
                                <div className="skills-highlight-card" key={item.label}>
                                    <span className="highlight-icon">{item.icon}</span>
                                    <div>
                                        <strong>{item.value}</strong>
                                        <span>{item.label}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="skills-panel">
                        <h3 className="skills-panel-title">
                            <span />
                            Technical Skills
                        </h3>

                        <div className="skills-list">
                            {skills.map((skill) => (
                                <div className="technical-skill" key={skill.name}>
                                    <div className={`technical-skill-icon ${skill.style}`}>
                                        {skill.mark}
                                    </div>

                                    <div className="technical-skill-content">
                                        <span className="technical-skill-name">{skill.name}</span>
                                        <div
                                            className="technical-skill-track"
                                            role="progressbar"
                                            aria-label={`${skill.name} proficiency`}
                                            aria-valuenow={skill.progress}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                        >
                                            <span style={{ width: `${skill.progress}%` }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="tools-panel">
                    <h3 className="skills-panel-title">
                        <span />
                        Tools &amp; Technologies
                    </h3>

                    <div className="tools-list">
                        {tools.map((tool) => (
                            <div className="tool-item" key={tool.name}>
                                <div className={`tool-icon ${tool.style}`}>
                                    {tool.mark}
                                </div>
                                <span>{tool.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SkillsSection;
