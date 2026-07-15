
import React from "react";
import "./About.css";
function About() {
  return (
    <div className="about-pro">

      <div className="about-card">

        {/* LEFT IMAGE */}
        <div className="about-left">
          <img src="/About-bg.jpg" alt="profile" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-right">

          <h2>About Me</h2>

          <h3>Hi, I'm Rutwik Kale 👋</h3>

          <p>
            I am a Java Full Stack Developer passionate about building
            scalable and efficient web applications.
          </p>

          <p>
            I specialize in Spring Boot for backend development and React
            for building modern user interfaces.
          </p>

          <p>
            I enjoy solving real-world problems and continuously improving
            my coding skills.
          </p>

          {/* HIGHLIGHTS */}
          <div className="about-info">
            <div>
              <h4>Projects</h4>
              <p>10+</p>
            </div>

            <div>
              <h4>Experience</h4>
              <p>Fresher</p>
            </div>

            <div>
              <h4>Focus</h4>
              <p>Full Stack</p>
            </div>
          </div>

          {/* TAGS */}
          <div className="about-tags">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>React</span>
            <span>MySQL</span>
            <span>REST API</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;