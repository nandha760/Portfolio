import "./Navbar.css";
import ThemeToggle from "../Theme/ThemeToggle";
import logo from "../../assets/logo.png";

export default function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">NG</div>
      <nav>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>
      </nav>

      <div className="navbar-actions">
        <ThemeToggle />

        <a href="#contact" className="resume-btn">
          Hire Me
        </a>
      </div>

    </header>
  );
}