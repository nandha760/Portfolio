import "./Hero.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { track } from "@vercel/analytics";

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <motion.div
          className="badge"
          initial={{ opacity: 0, scale: .8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: .3 }}
        >
          ● Available for Work
        </motion.div>

        <motion.p
          className="hello"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          className="name"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .8 }}
        >
          NANTHAGOPAL 
        </motion.h1>

        <div className="role">

          <TypeAnimation
            sequence={[
              "Software Engineer",
              2000,
              "Full Stack Developer",
              2000,
              "Python Developer",
              2000,
              "Cybersecurity Enthusiast",
              2000,
              "Network Engineer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />

        </div>

        <motion.p
          className="description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          Building secure, scalable and modern digital experiences
          with clean code and exceptional user experiences.
        </motion.p>

        <motion.div
          className="buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >

          <a
            href="/resume/Nanthagopal(2).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="primary"
            onClick={() => track("Resume View")}
          >
            View Resume
          </a>
          

          <button
            className="secondary"
            onClick={() => {
              track("Certification Click");

              document
                .getElementById("certifications")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Certification
          </button>

        </motion.div>

      </motion.div>

    </section>
  );
}