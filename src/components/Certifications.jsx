
import React from "react";

const certifications = [
  {
    title: "Getting Started with Full Stack Java Development",
    issuer: "Simplilearn",
    year: "Nov 2026",
    category: "Java Full Stack",
    link: "/certificates/Java_Full_Stack.pdf",
  },
  {
    title: "Oracle Certified Generative AI Professional",
    issuer: "Oracle",
    year: "",
    category: "Generative AI",
    // Add the Oracle PDF after placing it in public/certificates
  },
  {
    title: "Industry Immersion Program (Elite)",
    issuer: "Alliance University",
    year: "",
    category: "Industry Immersion",
    link: "/certificates/Immersive _Program_Certificate _Elite.pdf",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="certifications section">
      <div className="container">
        <h2 className="section-title">
          Certifications<span>.</span>
        </h2>

        <p className="section-subtitle">
          Professional certifications and achievements.
        </p>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="certification-card"
              key={index}
            >
              <div className="certification-icon">✦</div>

              <span className="certification-category">
                {cert.category}
              </span>

              <h3>{cert.title}</h3>

              <p>{cert.issuer}</p>

              {cert.year && (
                <span className="certification-year">
                  {cert.year}
                </span>
              )}

              <span className="view-certificate">
                View Certificate ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
