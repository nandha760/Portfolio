import "./About.css";
import { motion } from "framer-motion";
import profile from "../../assets/images/profile.webp"; // Replace with your image
import {
  FaGraduationCap,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaBullseye,
} from "react-icons/fa";

export default function About() {
  return (
    <section className="about" id="about">

        <motion.div
          className="about-image"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
         <img
            src={profile}
            alt="Nanthagopal G"
            loading="eager"
        />
         </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

        <p className="section-title">ABOUT ME</p>

        <h2>
          Passionate Full Stack Developer &
          <span> Python Developer</span>
        </h2>

        <p className="about-text">
          I'm <strong>Nanthagopal</strong>, a Computer Science graduate
          passionate about creating modern web applications and solving
          real-world problems through technology.

          I enjoy building responsive user interfaces using React,
          developing scalable backend applications, and continuously
          expanding my knowledge in Cybersecurity and Cloud technologies.
        </p>

        <div className="about-info">

          <div className="info-card">

          <div className="card-icon">
              <FaGraduationCap />
          </div>

            <h3>Education</h3>

            <p>B.E. Computer Science</p>

          </div>

          <div className="info-card">

    <div className="card-icon">
        <FaLaptopCode />
    </div>

    <h3>Experience</h3>

    <p>Full Stack Development</p>

          </div>

          <div className="info-card">

          <div className="card-icon">
            <FaMapMarkerAlt />
          </div>

          <h3>Location</h3>

          <p>Chennai, India</p>

          </div>

          <div className="info-card">

          <div className="card-icon">
            <FaBullseye />
          </div>

          <h3>Career Goal</h3>

          <p>Software Engineer</p>

        </div>

        </div>

      </motion.div>

    </section>
  );
}