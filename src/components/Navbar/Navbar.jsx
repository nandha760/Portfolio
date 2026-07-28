import { useState, useEffect } from "react";
import "./Navbar.css";
import ThemeToggle from "../Theme/ThemeToggle";
import { track } from "@vercel/analytics";
import logo from "../../logo.webp";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const closeMenu = () => setMenuOpen(false);

  const sections = [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "contact",
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar">
      <div className="logo">
        <img src={logo} alt="N Logo" className="logo-img" />
      </div>

      {/* Desktop Navigation */}
      <nav>
        <ul className="nav-links">
          <li>
            <a href="#home" className={active === "home" ? "active" : ""}>
              Home
            </a>
          </li>

          <li>
            <a href="#about" className={active === "about" ? "active" : ""}>
              About
            </a>
          </li>

          <li>
            <a href="#skills" className={active === "skills" ? "active" : ""}>
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className={active === "projects" ? "active" : ""}>
              Projects
            </a>
          </li>

          <li>
            <a href="#experience" className={active === "experience" ? "active" : ""}>
              Experience
            </a>
          </li>

          <li>
            <a
                href="#contact"
                className={active === "contact" ? "active" : ""}
                onClick={() => track("Contact Navigation Click")}
              >
                Contact Us
              </a>
          </li>
        </ul>
      </nav>

      <div className="navbar-actions">
        <ThemeToggle />

       <a
        href="#contact"
        className="resume-btn"
        onClick={() => track("Hire Me Click")}
      >
        Hire Me
      </a>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <a
          href="#home"
          className={active === "home" ? "active" : ""}
          onClick={closeMenu}
        >
          Home
        </a>

        <a
          href="#about"
          className={active === "about" ? "active" : ""}
          onClick={closeMenu}
        >
          About
        </a>

        <a
          href="#skills"
          className={active === "skills" ? "active" : ""}
          onClick={closeMenu}
        >
          Skills
        </a>

        <a
          href="#projects"
          className={active === "projects" ? "active" : ""}
          onClick={closeMenu}
        >
          Projects
        </a>

        <a
          href="#experience"
          className={active === "experience" ? "active" : ""}
          onClick={closeMenu}
        >
          Experience
        </a>

       <a
        href="#contact"
        className={active === "contact" ? "active" : ""}
        onClick={() => {
          track("Contact Navigation Click");
          closeMenu();
        }}
      >
        Contact Us
      </a>

       <a
        href="#contact"
        className="mobile-hire-btn"
        onClick={() => {
          track("Hire Me Click");
          closeMenu();
        }}
      >
        Hire Me
      </a>
      </div>
    </header>
  );
}