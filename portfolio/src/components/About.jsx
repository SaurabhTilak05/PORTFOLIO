import React from "react";
import "./About.css";
import profile from "../assets/profile.jpg";
import BackgroundLayer from "./BackgroundLayer";
import Reveal from "./Reveal";

function About() {
  return (
    <section id="about" className="about">
      <BackgroundLayer image="about.jpg" position="center 42%" />
      <Reveal className="container about-container">
        <div className="about-text">
          <h2>About Me</h2>

          <p>
            Hello! I’m <b>Saurabh Tilak</b>, a full stack developer who builds,
            maintains, and deploys web applications with{" "}
            <b>Java, Spring Boot, React.js, Node.js, and MySQL</b>. I design
            REST APIs, connect third-party services, and ship responsive
            interfaces on live client projects.
          </p>

          <p>
            I hold a <b>Bachelor of Computer Science</b> from{" "}
            <b>Dr. Babasaheb Ambedkar Marathwada University</b> (July 2022 – May
            2025) with a CGPA of <b>8.30 / 10</b>. I have solved{" "}
            <b>300+ DSA problems</b> on LeetCode.
          </p>

          <p>
            I work as a <b>Software Developer</b> at <b>Sparken IT Solution</b> on{" "}
            <b>PostMySiteAI</b>, <b>Club Rummy</b>, <b>GoTax</b>, and{" "}
            <b>eCashbook</b>. PostMySiteAI includes social publishing plus
            Google Ads, Meta Ads, and OpenAI content generation inside that
            product. Before that I was a{" "}
            <b>Junior Software Developer</b> at <b>Creazione Software</b> and a{" "}
            <b>Full Stack Trainee</b> at <b>Giri’s TECH HUB</b>.
          </p>

          <p>
            I also configure hosting, deploy sites, and manage databases through
            cPanel, and I use AI-assisted tools to speed up development and
            debugging.
          </p>

          <a href="#skills" className="btn">View My Skills</a>
        </div>

        <div className="about-img-container">
          <img src={profile} alt="Saurabh Tilak" className="about-img" />
        </div>
      </Reveal>
    </section>
  );
}

export default About;
