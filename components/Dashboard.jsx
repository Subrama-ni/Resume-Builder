import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import ATSChecker from "../components/ATSChecker";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";

export default function Dashboard() {
  const [resumeData, setResumeData] = useState(null);

  // Example: fetch resume data if needed
  useEffect(() => {
    // fetchResumeData().then(data => setResumeData(data));
  }, []);

  const resumeText = resumeData
    ? `${resumeData.name}\n${resumeData.summary}\n${resumeData.skills}\n${resumeData.education}`
    : "";

  return (
    <div className="dashboard">
      {/* Hero Section */}
      <section className="hero">
        <h1>AI Resume Builder</h1>
        <p>Build your professional, ATS-optimized resume in minutes using AI.</p>
        <Link to="/builder">
          <button className="start-btn">Start Building →</button>
        </Link>
      </section>

      {/* Main Dashboard Grid */}
      <section className="dashboard-grid">
        <div className="grid-item">
          <ResumeForm />
        </div>
        {resumeData && (
          <div className="grid-item">
            <ResumePreview data={resumeData} />
          </div>
        )}
        <div className="grid-item full-width">
          <ATSChecker resumeText={resumeText} />
        </div>
      </section>
    </div>
  );
}
