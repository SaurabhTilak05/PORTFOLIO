import React from "react";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import BackgroundLayer from "./BackgroundLayer";
import "./Hero.css";

function Hero() {
  return (
    <section id="hero" className="hero">
      <BackgroundLayer image="exp1.jpg" position="center 38%" eager />
      <div className="container hero-container">
        <h1>
          Hi, I'm <span className="highlight">Saurabh Tilak</span>
        </h1>

        <p className="hero-title">Full Stack Developer · React.js, Java, Spring Boot, Node.js, MySQL</p>

        <TypeAnimation
          sequence={[
            "Full Stack Developer",
            2000,
            "React.js & Java",
            2000,
            "Spring Boot & Node.js",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
          className="typing"
        />

        <p className="intro-text">
          I build and deploy web applications with Java, Spring Boot, React.js,
          Node.js, and MySQL. My work includes REST APIs, third-party
          integrations, and live client products. I have solved 300+ problems
          on LeetCode.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} className="btn" download>
            Download Resume
          </a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>

        <div className="social-icons">
          <a href="https://github.com/SaurabhTilak05" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/saurabh-tilak-502ab6350/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="mailto:saurabhtilak05@gmail.com" aria-label="Email">
            <FaEnvelope />
          </a>
          <a href="https://leetcode.com/u/Saurabh_Tilak/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
            <SiLeetcode />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
