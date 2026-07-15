import { useEffect, useState } from "react";
import "./home.css";

function Home() {
  const [text, setText] = useState("");
  const fullText = "Java Full Stack Developer";

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;

      if (i > fullText.length) clearInterval(interval);
    }, 90);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-hero">

      <div className="home-overlay"></div>

      <div className="home-content">

        <h1>
          Hi, I'm <span>Rutwik Kale</span> 
        </h1>

        <h2 className="typing">{text}</h2>

        <p>
          I build scalable web applications using
          Spring Boot, React, and MySQL.
        </p>

        <div className="home-buttons">
          <a href="/resume.pdf" download>
            <button className="btn primary">📄 Resume</button>
          </a>

          
        </div>

      </div>
    </div>
  );
}

export default Home;