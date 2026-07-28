import "./Projects.css";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { useState } from "react";
import projects from "../../data/projects";

export default function Projects() {
  const [playingVideo, setPlayingVideo] = useState(null);

  return (
    <section className="projects" id="projects">
      <motion.div
        className="project-heading"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p>FEATURED PROJECTS</p>

        <h2>
          Building Real World <span>Solutions</span>
        </h2>
      </motion.div>

      <div className="project-container">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="project-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
         
            {/* Left Side */}
            <div className="project-image">
              <AnimatePresence mode="wait">
                {playingVideo === project.id ? (
                  <motion.video
                    key="video"
                    className="project-video"
                    src={project.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                  />
                ) : (
                  <motion.img
                    key="image"
                    src={project.image}
                    alt={project.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Right Side */}
            <div className="project-content">
              <p className="project-subtitle">
                {project.subtitle}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-stack">
                {project.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              <div className="project-buttons">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-btn"
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
                {playingVideo === project.id ? (
                  <button
                    onClick={() => setPlayingVideo(null)}
                    className="demo-btn"
                  >
                    🖼 Show Image
                  </button>
                ) : (
                  <button
                    onClick={() => setPlayingVideo(project.id)}
                    className="demo-btn"
                  >
                    🎥 Demo Video
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}