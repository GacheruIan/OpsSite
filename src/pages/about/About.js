import React from "react";
import { FaCode, FaLightbulb, FaUsersCog } from "react-icons/fa";
import "./About.css";

export default function About() {
  return (
    <div className="about">
      <h1>About This Project</h1>
      <p>
        This project management tool is designed specifically for software development teams.
        It simplifies collaboration, improves productivity, and aligns project tasks with the
        Software Development Lifecycle (SDLC).
      </p>

      <div className="about-cards">
        <div className="about-card">
          <FaCode className="icon" />
          <h2>Developer-Centered</h2>
          <p>Built with features that address the unique workflows of software developers.</p>
        </div>
        <div className="about-card">
          <FaLightbulb className="icon" />
          <h2>Efficient</h2>
          <p>Reduces reliance on multiple tools by offering a unified collaboration platform.</p>
        </div>
        <div className="about-card">
          <FaUsersCog className="icon" />
          <h2>Collaborative</h2>
          <p>Encourages effective teamwork with task assignments and real-time updates.</p>
        </div>
      </div>
    </div>
  );
}
