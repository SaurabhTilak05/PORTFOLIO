import React from "react";
import "./Experience.css";
import { FaBriefcase, FaMapMarkerAlt, FaTrophy } from "react-icons/fa";
import BackgroundLayer from "./BackgroundLayer";
import Reveal from "./Reveal";

const experiences = [
  {
    year: "Dec 2025 – Present",
    role: "Software Developer",
    company: "Sparken IT Solution",
    location: "Pune",
    current: true,
    accent: "#00c9a7",
    tech: ["PostMySiteAI", "Club Rummy", "GoTax", "eCashbook"],
    responsibilities: [
      "Worked on PostMySiteAI, a social publishing product for Facebook, Instagram, LinkedIn, and X.",
      "Inside PostMySiteAI, built Google Ads and Meta Ads campaign workflows and an OpenAI feature that writes posts and ad copy from client details.",
      "Worked on GoTax and eCashbook: business validations, access control, workflows, and issue resolution.",
      "Tested, debugged, and deployed across local, staging, and live environments.",
      "Checked Club Rummy APK builds and coordinated release validation with testers.",
    ],
    achievements: [
      "Shipped Google Ads, Meta Ads, and OpenAI content generation as part of the live PostMySiteAI product.",
    ],
  },
  {
    year: "May 2025 – Nov 2025",
    role: "Junior Software Developer",
    company: "Creazione Software",
    location: "Pune",
    accent: "#6c63ff",
    tech: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs", "Postman"],
    responsibilities: [
      "Developed and maintained the Quick Start Career job portal with Java, Spring Boot, React.js, and MySQL.",
      "Designed REST APIs for the Job Seeker, HR, and Admin modules.",
      "Built responsive React interfaces and connected them to those APIs.",
      "Designed and optimized MySQL structures and queries.",
      "Tested APIs in Postman, fixed bugs, and took part in testing and deployment.",
    ],
    achievements: [
      "Delivered the live portal at quickstartcareer.in.",
    ],
  },
  {
    year: "Aug 2024 – May 2025",
    role: "Full Stack Development Trainee",
    company: "Giri’s TECH HUB Pvt. Ltd.",
    location: "Pune",
    accent: "#3b82f6",
    tech: ["Core Java", "Spring Boot", "Node.js", "React.js", "MySQL", "REST APIs"],
    responsibilities: [
      "Completed practical training in Core Java, Spring Boot, Node.js, React.js, JavaScript, and MySQL.",
      "Built full-stack applications by connecting frontend, backend, and database.",
      "Designed REST APIs with Spring Boot and Node.js.",
      "Applied OOP, the Collections Framework, and multithreading.",
      "Built responsive interfaces with HTML, CSS, JavaScript, and React.js.",
    ],
    achievements: [
      "Practiced debugging, testing, database work, and version control with Git on those applications.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="experience">
      <BackgroundLayer image="exp.jpg" position="center 28%" />
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="experience-intro">
          Live client products at Sparken, a production job portal at Creazione, and full-stack training at Giri’s TECH HUB.
        </p>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <Reveal
              as="article"
              key={`${exp.company}-${exp.year}`}
              className={`experience-card${exp.current ? " is-current" : ""}`}
              style={{ "--accent": exp.accent }}
              delay={index * 120}
            >
              <span className="experience-marker" aria-hidden="true">
                <FaBriefcase />
              </span>

              <div className="experience-card-inner">
                <header className="experience-header">
                  <div className="experience-meta">
                    <span className="experience-year">{exp.year}</span>
                    {exp.current && <span className="experience-badge">Current</span>}
                  </div>
                  <h3 className="experience-role">{exp.role}</h3>
                  <p className="experience-company">
                    {exp.company}
                    <span className="experience-location">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                  </p>
                </header>

                <div className="experience-tech">
                  {exp.tech.map((item) => (
                    <span key={item} className="experience-chip">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="experience-body">
                  <div className="experience-block">
                    <h4>Responsibilities</h4>
                    <ul>
                      {exp.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="experience-highlight">
                    <h4>
                      <FaTrophy /> Key Achievement
                    </h4>
                    {exp.achievements.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
