// src/pages/tools/Tools.js
import React from "react";
import "./Tools.css";
import dockerLogo from "../../assets/docker.svg";
import pipelineLogo from "../../assets/pipeline.svg";
import sonarqubeLogo from "../../assets/sonarqube.svg";

const Tools = () => {
  const tools = [
    { name: "Docker", img: dockerLogo, desc: "Containerization platform to package and deploy applications consistently." },
    { name: "CI/CD Pipelines", img: pipelineLogo, desc: "Automated build and deployment pipelines for faster delivery." },
    { name: "SonarQube", img: sonarqubeLogo, desc: "Code quality and security analysis tool integrated with pipelines." }
  ];

  return (
    <div className="tools-container">
      <h1 className="tools-title">Tools & Technologies</h1>
      <div className="tools-grid">
        {tools.map((tool, idx) => (
          <div key={idx} className="tool-card">
            <img src={tool.img} alt={tool.name} className="tool-img" />
            <h2>{tool.name}</h2>
            <p>{tool.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tools;
