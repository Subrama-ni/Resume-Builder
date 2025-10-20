import React from "react";
import { useNavigate } from "react-router-dom";
import "../src/styles/LandingPage.css";
import heroImage from "../src/assets/ai_resume_preview.jpg";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="navbar">
        <div className="logo">ResumeBuilderAI</div>
        <nav>
          <ul>
            <li>Resume</li>
            <li>Cover Letter</li>
            <li>Blog</li>
            <li>Pricing</li>
            <li>For Organizations</li>
          </ul>
          <button className="my-doc-btn">My Documents</button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1>AI Resume Builder</h1>
          <p>
            Create a tailored resume with the right keywords, improve your
            writing & highlight your strengths.
          </p>
          <button className="cta-btn" onClick={() => navigate("/builder")}>
            Build your resume with AI
          </button>
          <div className="reviews">
            <span>Excellent ⭐⭐⭐⭐⭐ 4,910 Reviews</span>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="AI Resume Preview" />
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
