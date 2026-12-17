import React, { useState } from "react";
import "./Certificates.css";
import CertificateCard from "./CertificateCard";
import CertificateModal from "./CertificateModal";
import BackgroundLayer from "./BackgroundLayer";
import Reveal from "./Reveal";

function Certificates() {
  const base = import.meta.env.BASE_URL;
  const [activeCert, setActiveCert] = useState(null);

  const certificates = [
    {
      title: "SQL Developer",
      topic: "Infosys Springboard",
      file: "SQL Developer.pdf",
    },
    {
      title: "Java Certificate",
      topic: "Java programming fundamentals",
      file: "Java Certificate.pdf",
    },
    {
      title: "Java Spring Boot",
      topic: "Spring Boot backend development",
      file: "Java Spring Boot.pdf",
    },
    {
      title: "Programming in Core Java",
      topic: "Core Java & OOP",
      file: "Programming in Core Java.pdf",
    },
    {
      title: "Learn JavaScript",
      topic: "JavaScript fundamentals",
      file: "Learn JavaScript.pdf",
    },
    {
      title: "Node.js",
      topic: "Node.js backend development",
      file: "Node JS.pdf",
    },
    {
      title: "GitHub Tutorial",
      topic: "Git & GitHub version control",
      file: "GitHub Tutorial Beginner's Training Guide.pdf",
    },
    {
      title: "AI Agents",
      topic: "AI agents & automation",
      file: "AI Agents.pdf",
    },
    {
      title: "Generative AI for Project Managers",
      topic: "Generative AI in project management",
      file: "Generative AI for Project Managers.pdf",
    },
    {
      title: "Google Cloud Generative AI Leader",
      topic: "Google Cloud Generative AI",
      file: "Google Cloud Generative AI Leader.pdf",
    },
    {
      title: "Multi-Cloud Data Protection",
      topic: "Multi-cloud data protection & replication",
      file: "Multi-Cloud Data Protection and Replication.pdf",
    },
  ];

  const pdfUrl = (file) => `${base}certificates/${encodeURIComponent(file)}`;

  return (
    <section id="certificates" className="certificates">
      <BackgroundLayer image="skill3.jpg" position="center center" />
      <div className="container">
        <h2 className="certificates-title">Certificates</h2>
        <p className="certificates-intro">
          Full Stack Java Development from Giri’s TECH HUB, covering Core Java,
          Spring Boot, REST APIs, React.js, and SQL. SQL Developer is from
          Infosys Springboard. Open a card to preview the file.
        </p>

        <div className="certificates-scroll">
          {certificates.map((cert, index) => (
            <Reveal key={cert.file} delay={index * 50}>
              <CertificateCard
                certificate={cert}
                url={pdfUrl(cert.file)}
                onPreview={setActiveCert}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {activeCert && (
        <CertificateModal
          certificate={activeCert}
          url={pdfUrl(activeCert.file)}
          onClose={() => setActiveCert(null)}
        />
      )}
    </section>
  );
}

export default Certificates;
