
import type { FormEvent } from "react";
import { useState } from "react";

import {
    ArrowRight,
    ArrowUpRight,
    Mail,
    MessageSquare,
    Send,
    User,
} from "lucide-react";

import "./ContactSection.css";

function ContactSection() {
    const [formValues, setFormValues] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const isFormValid =
        formValues.name.trim() !== "" &&
        formValues.email.trim() !== "" &&
        formValues.subject.trim() !== "" &&
        formValues.message.trim() !== "";

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!isFormValid) return;

        const form = event.currentTarget;
        const formData = new FormData(form);

        const name = String(formData.get("name") || "");
        const email = String(formData.get("email") || "");
        const subject = String(formData.get("subject") || "");
        const message = String(formData.get("message") || "");

        const emailBody = [
            `Name: ${name}`,
            `Email: ${email}`,
            "",
            message,
        ].join("\n");

        const mailtoLink =
            `mailto:justinepauladan12@gmail.com` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(emailBody)}`;

        window.location.href = mailtoLink;
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">
                <div className="contact-heading">
                    <div className="contact-eyebrow">
                        <span />
                        GET IN TOUCH
                    </div>

                    <h2>
                        Contact <span>Me</span>
                    </h2>

                    <p>
                        I'm always open to new opportunities, collaborations,
                        <br className="desktop-break" /> or just a friendly hello. Let's connect!
                    </p>
                </div>

                <div className="contact-content">

                    <div className="contact-info-card">

                        <div className="contact-code-visual" aria-hidden="true">
                            <div className="code-visual-circle" />
                            <div className="code-visual-dots" />

                            <div className="code-editor-window">
                                <div className="code-editor-header">
                                    <span className="editor-dot red" />
                                    <span className="editor-dot yellow" />
                                    <span className="editor-dot green" />
                                </div>

                                <div className="code-editor-body">
                                    <div className="code-editor-sidebar">
                                        <span />
                                        <span />
                                        <span />
                                        <span />
                                    </div>

                                    <div className="code-editor-lines">
                                        <div><span>1</span><i className="line-blue" /></div>
                                        <div><span>2</span><i className="line-purple" /></div>
                                        <div><span>3</span><i className="line-green" /></div>
                                        <div><span>4</span><i className="line-cyan" /></div>
                                        <div><span>5</span><i className="line-lime" /></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CONTACT INFORMATION */}
                        <div className="contact-info-content">
                            <div className="contact-info-title">
                                <span />
                                <h3>Let's Work Together</h3>
                            </div>

                            <p className="contact-info-description">
                                Whether you have a project, opportunity, or just want to
                                connect — I'd love to hear from you.
                            </p>

                            <div className="contact-links">
                                <a href="mailto:justinepauladan12@gmail.com">
                                    <span className="contact-link-icon">
                                        <Mail size={20} />
                                    </span>
                                    <span>justinepauladan12@gmail.com</span>
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/justine-paul-adan"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <span className="contact-link-icon linkedin-mark">in</span>
                                    <span>linkedin.com/in/justine-paul-adan</span>
                                </a>

                                <a
                                    href="https://github.com/justine-paul-adan"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub"
                                >
                                    <span className="contact-link-icon">
                                        <svg
                                            viewBox="0 0 24 24"
                                            width="21"
                                            height="21"
                                            fill="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.2 4.8 18.2 5 18.2 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                                        </svg>
                                    </span>
                                    <span>github.com/justine-paul-adan</span>
                                </a>
                            </div>
                        </div>
                    </div>


                    <div className="contact-form-card">
                        <div className="contact-form-heading">
                            <h3>Send Me a Message</h3>
                            <p>
                                Fill out the form below and I'll get back to you as soon as
                                possible.
                            </p>
                        </div>

                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="contact-form-row">
                                <label className="contact-input-wrapper">
                                    <User size={19} />
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        aria-label="Your name"
                                        value={formValues.name}
                                        onChange={(e) =>
                                            setFormValues({ ...formValues, name: e.target.value })
                                        }
                                        required
                                    />
                                </label>

                                <label className="contact-input-wrapper">
                                    <Mail size={19} />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Your Email"
                                        aria-label="Your email"
                                        value={formValues.email}
                                        onChange={(e) =>
                                            setFormValues({ ...formValues, email: e.target.value })
                                        }
                                        required
                                    />
                                </label>
                            </div>

                            <label className="contact-input-wrapper">
                                <MessageSquare size={19} />
                                <input
                                    type="text"
                                    name="subject"
                                    placeholder="Subject"
                                    aria-label="Subject"
                                    value={formValues.subject}
                                    onChange={(e) =>
                                        setFormValues({ ...formValues, subject: e.target.value })
                                    }
                                    required
                                />
                            </label>

                            <label className="contact-input-wrapper contact-message-wrapper">
                                <MessageSquare size={19} />
                                <textarea
                                    name="message"
                                    placeholder="Your Message"
                                    aria-label="Your message"
                                    value={formValues.message}
                                    onChange={(e) =>
                                        setFormValues({ ...formValues, message: e.target.value })
                                    }
                                    required
                                />
                            </label>

                            <button
                                type="submit"
                                className="contact-submit-button"
                                disabled={!isFormValid}
                            >
                                <Send size={19} />
                                Send Message
                                <ArrowRight size={20} />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="contact-opportunities">
                    <div className="contact-opportunity-icon">
                        <ArrowUpRight size={34} />
                    </div>

                    <div className="contact-opportunity-text">
                        <h3>Open for Opportunities</h3>
                        <p>
                            I'm currently looking for new challenges in software development
                            and creative technology.
                        </p>
                    </div>

                    <a href="mailto:justinepauladan12@gmail.com">
                        Let's Connect
                        <ArrowRight size={19} />
                    </a>
                </div>

                <div className="contact-footer">
                    <span>✳</span>
                    BUILD <i>•</i> LEARN <i>•</i> GROW
                    <span>✳</span>
                </div>
            </div>
        </section>
    );
}

export default ContactSection;
