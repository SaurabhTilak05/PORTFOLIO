import React, { useRef } from "react";
import "./Projects.css";
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import diwaliImg from "../assets/diwali.png";
import BackgroundLayer from "./BackgroundLayer";
import Reveal from "./Reveal";

function Projects() {
  const railRef = useRef(null);
  const projects = [
    {
      title: "PostMySiteAI",
      kind: "Client product",
      featured: true,
      description:
        "Social media management and advertising platform. Users publish content and run ad campaigns from client and staff panels.",
      tech: ["React.js", "JavaScript", "PHP", "MySQL", "REST APIs"],
      features: [
        "Publishing to Facebook, Instagram, and LinkedIn",
        "Google Ads and Meta Ads campaigns built into this product",
        "OpenAI post and ad-copy generation built into this product",
      ],
      note: "Live client product at Sparken IT Solution.",
    },
    {
      title: "Employee Management System",
      kind: "Full stack",
      description:
        "Full-stack employee records app with Spring Boot APIs, a React UI, and MySQL through JDBC.",
      tech: ["Spring Boot", "Spring MVC", "React.js", "MySQL", "JDBC", "REST API"],
      features: [
        "Complete CRUD for employee records",
        "Controller, service, and data-access layers",
        "Validation, exception handling, and Postman checks",
      ],
      github: "https://github.com/SaurabhTilak05/EmployeeManagementSystem",
    },
    {
      title: "Online Job Portal (Quick Start Career)",
      kind: "Live product",
      description:
        "Full-stack job portal for Job Seekers, HR, and Admin, with REST APIs, a React UI, and MySQL.",
      tech: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs"],
      features: [
        "APIs for Seeker, HR, and Admin",
        "React screens connected to those APIs",
        "Optimized MySQL and Postman testing",
      ],
      liveLink: "https://quickstartcareer.in/",
      github: "https://github.com/SaurabhTilak05/OnlineJobPortalApplication",
    },
    {
      title: "Jewelry Shop Management System",
      kind: "Desktop app",
      description:
        "Standalone desktop app the client uses every day for inventory, billing, and sales.",
      tech: ["Electron.js", "React.js", "Node.js", "Express.js", "MySQL"],
      features: [
        "Invoices, sales history, payments, and reports",
        "REST APIs for products, customers, billing, and sales",
        "Deployed on the client’s own machine",
      ],
      note: "In daily use on the client system. The source is private.",
    },
    {
      title: "Car Racing Pro",
      kind: "Game",
      description:
        "Racing game built with React and HTML5 Canvas, with a custom game loop, touch controls, and audio.",
      tech: ["React.js", "HTML5 Canvas", "CSS", "JavaScript"],
      features: [
        "Custom canvas game loop",
        "Touch-friendly controls",
        "Audio and responsive gameplay",
      ],
      liveLink: "https://saurabhtilak05.github.io/carracingreact/",
      github: "https://github.com/SaurabhTilak05/carracingreact",
    },
    {
      title: "Diwali Celebration Website",
      kind: "Frontend",
      description:
        "Festive React site with glowing diyas, interactive lights, and smooth animations.",
      tech: ["React.js", "CSS", "Animation"],
      features: [
        "Interactive festive visuals",
        "Smooth CSS animations",
        "Responsive layout",
      ],
      image: diwaliImg,
      liveLink: "https://saurabhtilak05.github.io/Diwali_Project/",
      github: "https://github.com/SaurabhTilak05/Diwali_Project",
    },
    {
      title: "Student Record Management System",
      kind: "Java",
      description:
        "Console Java app that stores student details with file handling and object-oriented design.",
      tech: ["Java", "File Handling", "OOPs"],
      features: [
        "CRUD with file storage",
        "OOP-based design",
        "Console workflow",
      ],
      github: "https://github.com/SaurabhTilak05/Student-Record-Management",
    },
    {
      title: "Spring Boot REST API Development",
      kind: "API",
      description:
        "RESTful APIs with Spring Boot and MySQL for CRUD, validation, and Postman testing.",
      tech: ["Spring Boot", "MySQL", "REST API", "Maven"],
      features: [
        "Structured CRUD endpoints",
        "Data validation",
        "Postman integration testing",
      ],
      github: "https://github.com/SaurabhTilak05/spring-boot-crud-app-database",
    },
  ];

  return (
    <section id="projects" className="projects">
      <BackgroundLayer image="skill1.jpg" position="center 42%" />
      <div className="container">
        <h2 className="projects-title">My Projects</h2>
        <p className="projects-intro">
          Client products and applications from the resume, including PostMySiteAI and the live job portal.
        </p>

        <div className="projects-toolbar">
          <button type="button" className="projects-nav" aria-label="Previous projects" onClick={() => scrollProjects(railRef, -1)}>
            <FaChevronLeft />
          </button>
          <button type="button" className="projects-nav" aria-label="Next projects" onClick={() => scrollProjects(railRef, 1)}>
            <FaChevronRight />
          </button>
        </div>

        <div className="projects-scroll" ref={railRef} tabIndex={0} aria-label="Project list">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              className={`project-card${project.featured ? " is-featured" : ""}`}
              delay={Math.min(index, 4) * 70}
            >
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <>
      <div className="project-card-head">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="project-kind">{project.kind}</span>
      </div>

      {project.image && (
        <div className="project-image-wrap">
          <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
        </div>
      )}

      <div className="project-main">
        <h3>{project.title}</h3>
        <p className="project-desc">{project.description}</p>
      </div>

      <div className="project-foot">
        <ul className="project-features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="project-tech">
          {project.tech.map((item) => (
            <span className="project-chip" key={item}>{item}</span>
          ))}
        </div>
        <ProjectLinks project={project} />
      </div>
    </>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      {project.liveLink && (
        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-action">
          Live <FaExternalLinkAlt />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-action is-code">
          GitHub <FaGithub />
        </a>
      )}
      {project.note && <p className="project-note">{project.note}</p>}
    </div>
  );
}

function scrollProjects(railRef, direction) {
  const rail = railRef.current;
  if (!rail) return;
  const card = rail.querySelector(".project-card");
  const gap = 16;
  const distance = (card ? card.getBoundingClientRect().width : 340) + gap;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  rail.scrollBy({ left: direction * distance, behavior: reduce ? "auto" : "smooth" });
}

export default Projects;
