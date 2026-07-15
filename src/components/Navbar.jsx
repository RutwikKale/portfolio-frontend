import React, { useState } from "react";


function Navbar({ setPage }) {
  const [hovered, setHovered] = useState("");

  const navButtonStyle = (buttonName) => ({
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    padding: "8px 12px",
    borderRadius: "5px",
    transition: "0.3s",
    backgroundColor:
      hovered === buttonName ? "#334155" : "transparent",
  });

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 50px",
        backgroundColor: "#1e293b",
        color: "white",
      }}
    >
      <h2>Rutwik Kale</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <button
          style={navButtonStyle("home")}
          onMouseEnter={() => setHovered("home")}
          onMouseLeave={() => setHovered("")}
          onClick={() => setPage("home")}
        >
           Home
        </button>

        <button
          style={navButtonStyle("about")}
          onMouseEnter={() => setHovered("about")}
          onMouseLeave={() => setHovered("")}
          onClick={() => setPage("about")}
        >
          👨About
        </button>

        <button
          style={navButtonStyle("skills")}
          onMouseEnter={() => setHovered("skills")}
          onMouseLeave={() => setHovered("")}
          onClick={() => setPage("skills")}
        >
         🛠 Skills
        </button>

        <button
          style={navButtonStyle("projects")}
          onMouseEnter={() => setHovered("projects")}
          onMouseLeave={() => setHovered("")}
          onClick={() => setPage("projects")}
        >
          💻 Projects
        </button>

        <button
          style={navButtonStyle("contact")}
          onMouseEnter={() => setHovered("contact")}
          onMouseLeave={() => setHovered("")}
          onClick={() => setPage("contact")}
        >
          📞 Contact
        </button>
        
      </div>
    </nav>
  );
}

export default Navbar;