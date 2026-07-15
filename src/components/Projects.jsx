import { useEffect, useState } from "react";
import API from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    API.get("/projects")
      .then((res) => {
        setProjects(res.data);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
      });
  }, []);

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#f1f5f9",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        🚀 My Projects
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "25px",
        }}
      >
        {projects.map((project) => (
          <div
            key={project.id}
            style={{
              width: "350px",
              backgroundColor: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            

            <div style={{ padding: "20px" }}>
              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <p>
                <strong>Tech Stack:</strong>
                <br />
                {project.techStack}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "15px",
                }}
              >
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <button
                    style={{
                      backgroundColor: "#0f172a",
                      color: "white",
                      border: "none",
                      padding: "10px 15px",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    GitHub
                  </button>
                </a>

                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <button
                    style={{
                      backgroundColor: "#2563eb",
                      color: "white",
                      border: "none",
                      padding: "10px 15px",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Live Demo
                  </button>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <p style={{ textAlign: "center" }}>
          No projects found.
        </p>
      )}
    </div>
  );
}

export default Projects;