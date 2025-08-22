import "./Tools.css";
import dockerLogo from "../../assets/docker.svg";
import pipelineLogo from "../../assets/pipeline.svg";
import sonarqubeLogo from "../../assets/sonarqube.svg";

const Tools = () => {
  const tools = [
    {
      name: "Docker",
      img: dockerLogo,
      desc: "Containerization platform to package and deploy applications consistently.",
    },
    {
      name: "CI/CD Pipelines",
      img: pipelineLogo,
      desc: "Automated build and deployment pipelines for faster delivery.",
    },
    {
      name: "SonarQube",
      img: sonarqubeLogo,
      desc: "Code quality and security analysis tool integrated with pipelines.",
    },
  ];

  return (
    <div className="tools-container">
      <h1 className="tools-title">Tools & Technologies</h1>
      <div className="tools-grid">
        {tools.map((tool, idx) => (
          <div
            key={idx}
            className="tool-card"
            onClick={() => {
              if (tool.name === "SonarQube") {
                window.open(
                  "https://sonar.emalify.africa/dashboard?id=IK-OPS-PROJECT&codeScope=overall",
                  "_blank"
                );
              } else if (tool.name === "CI/CD Pipelines") {
                window.open(
                  "https://gitlab.com/GacherIan/final-project/-/pipelines?scope=all&page=1",
                  "_blank"
                );
              }
            }}
            style={{
              cursor:
                tool.name === "SonarQube" || tool.name === "CI/CD Pipelines"
                  ? "pointer"
                  : "default",
            }}
          >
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
