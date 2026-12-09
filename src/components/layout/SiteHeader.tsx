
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
    let ticking = false;

    const updateActiveSection = () => {
      const activationPoint = window.scrollY + window.innerHeight * 0.3;

      let currentSection = "home";

      navigation.forEach((item) => {
        const sectionId = item.href.slice(1);
        const section = document.getElementById(sectionId);

        if (section && section.offsetTop <= activationPoint) {
          currentSection = sectionId;
        }
      });

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (isAtBottom) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="site-header">
      <a href="#home" className="brand-logo">
        JUSTINE<span>.</span>
      </a>

      <nav className="site-navigation" aria-label="Main navigation">
        {navigation.map((item) => {
          const section = item.href.slice(1);

          return (
            <a
              key={item.label}
              href={item.href}
              className={activeSection === section ? "active" : ""}
              aria-current={
                activeSection === section ? "location" : undefined
              }
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <a href="#contact" className="site-contact-button">
        Let's talk <ArrowRight size={19} />
      </a>
    </header>
  );
}

export default SiteHeader;
