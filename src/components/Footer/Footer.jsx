import "./Footer.css";
import logo from "../../logo.webp";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
} from "react-icons/fa";

import { FaWhatsapp } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        {/* Left */}

        <div className="footer-left">

          <div className="footer-logo">

            <div className="logo-box">
              <img src={logo} alt="N Logo" className="footer-logo-img" />
            </div>

            <div>

              <h2>Nanthagopal</h2>

              <p>
                Full Stack Developer
              </p>

            </div>

          </div>

          <p className="footer-description">

            Building secure, scalable and modern digital
            experiences with clean code and exceptional
            user experience.

          </p>

          <a
            href="#contact"
            className="footer-button"
          >
            Let's Connect

            <FaArrowRight />

          </a>

        </div>

        {/* Pages */}

        <div className="footer-column">

          <h3>Pages</h3>

          <a href="#home">Home</a>

          <a href="#about">About</a>

          <a href="#experience">Experience</a>

          <a href="#skills">Skills</a>

          <a href="#projects">Projects</a>

          <a href="#contact">Contact</a>

        </div>

        {/* Social */}

        <div className="footer-column">

          <h3>Socials</h3>

          <div className="footer-social">

            <a
              href="https://github.com/nandha760"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/nanthagopal-g/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://wa.me/917397112643?text=Hi%20Nanthagopal,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>

          </div>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact</h3>

          <p>+91 7397112643</p>

          <p>Chennai, Tamil Nadu</p>

          <p>nanthagopal760@gmail.com</p>

        </div>

      </div>

      {/* Bottom */}

      <div className="footer-bottom">

        <p>

          © {new Date().getFullYear()} Nanthagopal G

          All Rights Reserved.

        </p>

      </div>

      {/* Background Name */}

      <div className="footer-background">

        NANDHA

      </div>

    </footer>
  );
}