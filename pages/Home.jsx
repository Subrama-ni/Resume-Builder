import React from "react";
import "../styles/App.css";
import AIGenerator from "../components/AIGenerator";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>AI Resume Builder</h1>
          <p>
            Create an ATS-friendly resume tailored by AI to highlight your
            strengths and skills.
          </p>
          <button
            onClick={() =>
              document
                .getElementById("ai-generator")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Build Your Resume with AI
          </button>
        </div>
        <div className="hero-glow"></div>
      </section>
      <AIGenerator />
    </div>
  );
}

export default Home;
