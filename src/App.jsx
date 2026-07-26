import { useState } from "react";

import Intro from "./components/Intro/Intro";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";

import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";


function App() {
  const [showHome, setShowHome] = useState(false);

  return (
    <>
      {showHome ? (
        <>
          <Navbar />

          <main>

            <section id="home">
              <Hero />
            </section>

            <section id="about">
              <About />
            </section>

            

            <section id="skills">
              <Skills />
            </section>

            <section id="projects">
              <Projects />
            </section>

            <section id="experience">
              <Experience />
            </section>

            
            <section id="certifications">
              <Certifications />
            </section>

            {/* Contact */}
            <section id="contact">
              <Contact />
            </section>

            <Footer />

          </main>
        </>
      ) : (
        <Intro onComplete={() => setShowHome(true)} />
      )}
    </>
  );
}

export default App;