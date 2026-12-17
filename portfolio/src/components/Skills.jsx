import React from "react";
import "./Skills.css";
import BackgroundLayer from "./BackgroundLayer";
import {
  FaJava,
  FaJs,
  FaPhp,
  FaReact,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaCode,
  FaLaptopCode,
  FaServer,
  FaTools,
  FaCubes,
  FaSitemap,
  FaDesktop,
  FaExchangeAlt,
  FaRobot,
  FaCloud,
  FaPlug,
  FaCogs,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiSpring,
  SiExpress,
  SiMysql,
  SiPostman,
  SiJquery,
  SiElectron,
  SiGithubcopilot,
  SiGooglegemini,
  SiOpenai,
  SiSubversion,
  SiEclipseide,
  SiCpanel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { LuMousePointer, LuWind } from "react-icons/lu";
import Reveal from "./Reveal";

const featuredSkills = [
  { name: "React.js", icon: <FaReact /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Spring Boot", icon: <SiSpringboot /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "JavaScript", icon: <FaJs /> },
];

const skillGroups = [
  {
    title: "Programming Languages",
    icon: <FaCode />,
    accent: "#00c9a7",
    skills: [
      { name: "Java", icon: <FaJava /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "PHP", icon: <FaPhp /> },
      { name: "SQL", icon: <FaDatabase /> },
    ],
  },
  {
    title: "Frontend",
    icon: <FaLaptopCode />,
    accent: "#6c63ff",
    skills: [
      { name: "React.js", icon: <FaReact /> },
      { name: "Bootstrap", icon: <FaBootstrap /> },
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
      { name: "jQuery", icon: <SiJquery /> },
      { name: "AJAX", icon: <FaExchangeAlt /> },
      { name: "Electron.js", icon: <SiElectron /> },
    ],
  },
  {
    title: "Backend",
    icon: <FaServer />,
    accent: "#3b82f6",
    skills: [
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "Spring MVC", icon: <SiSpring /> },
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "REST APIs", icon: <FaExchangeAlt /> },
      { name: "JDBC", icon: <FaPlug /> },
    ],
  },
  {
    title: "Database",
    icon: <FaDatabase />,
    accent: "#22d3ee",
    skills: [
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },
  {
    title: "Core CS",
    icon: <FaSitemap />,
    accent: "#f59e0b",
    skills: [
      { name: "DSA", icon: <FaSitemap /> },
      { name: "OOP", icon: <FaCubes /> },
      { name: "Multithreading", icon: <FaCogs /> },
      { name: "Operating Systems", icon: <FaDesktop /> },
    ],
  },
  {
    title: "Hosting & Deployment",
    icon: <FaCloud />,
    accent: "#34d399",
    skills: [
      { name: "cPanel", icon: <SiCpanel /> },
      { name: "Website Hosting", icon: <FaCloud /> },
      { name: "Project Deployment", icon: <FaServer /> },
      { name: "Server & Database Setup", icon: <FaDatabase /> },
    ],
  },
  {
    title: "Tools",
    icon: <FaTools />,
    accent: "#a78bfa",
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "SVN", icon: <SiSubversion /> },
      { name: "Eclipse", icon: <SiEclipseide /> },
      { name: "STS", icon: <SiSpring /> },
      { name: "VS Code", icon: <VscVscode /> },
      { name: "MySQL Workbench", icon: <SiMysql /> },
    ],
  },
  {
    title: "AI Tools",
    icon: <FaRobot />,
    accent: "#38bdf8",
    wide: true,
    skills: [
      { name: "Cursor", icon: <LuMousePointer /> },
      { name: "GitHub Copilot", icon: <SiGithubcopilot /> },
      { name: "Windsurf", icon: <LuWind /> },
      { name: "Codex", icon: <SiOpenai /> },
      { name: "ChatGPT", icon: <SiOpenai /> },
      { name: "Google Gemini", icon: <SiGooglegemini /> },
      { name: "Antigravity", icon: <FaRobot /> },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills">
      <BackgroundLayer image="skill2.jpg" position="center 40%" />
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <p className="skills-intro">
          Technologies and tools I use to design, build, and ship full-stack applications.
        </p>

        <Reveal className="skills-featured">
          {featuredSkills.map((skill) => (
            <div key={skill.name} className="featured-skill" title={skill.name}>
              <span className="featured-skill-icon">{skill.icon}</span>
              <span>{skill.name}</span>
            </div>
          ))}
        </Reveal>

        <div className="skills-categories">
          {skillGroups.map((group, index) => (
            <Reveal
              as="article"
              key={group.title}
              className={`skill-category${group.wide ? " skill-category-wide" : ""}`}
              style={{ "--accent": group.accent }}
              delay={index * 70}
            >
              <header className="skill-category-header">
                <span className="skill-category-icon">{group.icon}</span>
                <h3 className="skill-category-title">{group.title}</h3>
              </header>
              <div className="skills-grid">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="skill-card">
                    <span className="skill-card-icon">{skill.icon}</span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
