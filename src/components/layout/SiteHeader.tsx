
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import "./SiteHeader.css";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

function SiteHeader() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <a href="/#home" className="brand-logo">
        JUSTINE<span>.</span>
      </a>

      <nav className="site-navigation">
        {navigation.map((item) => {
          const section = item.href.slice(1);

          return (
            <a
              key={item.label}
              href={`/#${section}`}
              className={
                activeSection === section ? "active" : ""
              }
              aria-current={
                activeSection === section ? "page" : undefined
              }
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <a
        href="mailto:justinepauladan12@gmail.com"
        className="site-contact-button"
      >
        Let's talk <ArrowRight size={19} />
      </a>
    </header>
  );
}

export default SiteHeader;
