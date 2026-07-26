import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import "./Certifications.css";

const certifications = [
  {
    title: "Full Stack Development",
    issuer: "Edutantr",
    date: "Aug 2025",
    image: "/certificates/full-stack-development.png",
  },
  {
    title: "Python Programming",
    issuer: "Naativa",
    date: "2025",
    image: "/certificates/python-programming.png",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco NetAcad",
    date: "2025",
    image: "/certificates/introduction-to-cybersecurity.png",
  },
  {
    title: "CCNA 1: Introduction to Networks",
    issuer: "Cisco NetAcad",
    date: "2025",
    image: "/certificates/ccna-introduction-to-networks.png",
  },
];

export default function Certifications() {
  const [flippedCard, setFlippedCard] = useState(null);

  const toggleCard = (index) => {
    setFlippedCard(flippedCard === index ? null : index);
  };

  return (
    <section id="certifications" className="certifications">
      <div className="section-title">
        <h2>Certifications</h2>

        <p>
          Industry-recognized certifications that validate my technical
          knowledge, continuous learning, and commitment to professional
          growth.
        </p>
      </div>

      <div className="certificate-grid">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className={`certificate-card ${
              flippedCard === index ? "flipped" : ""
            }`}
          >
            <div className="certificate-inner">

              {/* FRONT */}
              <div className="certificate-front">
                <div>
                  <h3>{cert.title}</h3>

                  <p className="issuer">
                    <strong>Issued by:</strong> {cert.issuer}
                  </p>

                  <span className="date">{cert.date}</span>
                </div>

                <button
                  className="certificate-btn"
                  onClick={() => toggleCard(index)}
                >
                  <span>View Certificate</span>
                  <FiArrowUpRight size={18} />
                </button>
              </div>

              {/* BACK */}
              <div
                className="certificate-back"
                onClick={() => toggleCard(index)}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="certificate-image"
                />
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}