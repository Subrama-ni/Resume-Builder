import React, { useState } from "react";
import { jsPDF } from "jspdf";
import "./AIResumeBuilder.css";

// Dummy ATS analysis function
const getDummyATSAnalysis = (resume) => ({
  score: Math.floor(Math.random() * 31) + 70, // 70-100
  summary: "This is a sample ATS analysis summary for demonstration purposes.",
  strengths: ["Clear headings", "Relevant skills included", "Proper formatting"],
  weaknesses: ["Missing some keywords", "No quantifiable achievements"],
  suggestions: ["Add more keywords from job description", "Include measurable achievements"],
  missingKeywords: ["Leadership", "Project Management"],
});

export default function AIResumeBuilder() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    experience: "",
    skills: "",
    education: "",
  });
  const [generatedResume, setGeneratedResume] = useState(null);
  const [atsAnalysis, setAtsAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateDummyResume = () => {
    return {
      name: formData.name || "John Doe",
      email: formData.email || "johndoe@example.com",
      title: "Software Engineer",
      summary:
        "Experienced professional with a strong background in software development, problem-solving, and team collaboration.",
      skills: formData.skills
        ? formData.skills.split(",").map((s) => s.trim())
        : ["JavaScript", "React", "Node.js", "CSS"],
      experience: formData.experience
        ? formData.experience.split("\n").map((e) => e.trim())
        : ["Developed multiple web applications using React and Node.js."],
      education: formData.education
        ? formData.education.split("\n").map((e) => e.trim())
        : ["B.Sc. in Computer Science"],
      certifications: ["AWS Certified Developer", "Scrum Master Certification"],
    };
  };

  const generateResume = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content:
                "You are an expert career assistant. Generate a detailed, ATS-friendly professional resume in structured JSON format with fields: name, title, summary, skills[], experience[], education[], and certifications[].",
            },
            {
              role: "user",
              content: `Create a resume for ${formData.name}, based on: ${JSON.stringify(formData)}`,
            },
          ],
        }),
      });

      let resume = null;

      if (!response.ok) {
        console.error("OpenAI API Error:", await response.text());
        resume = generateDummyResume();
      } else {
        const data = await response.json();
        const text = data.choices?.[0]?.message?.content;
        try {
          resume = JSON.parse(text);
        } catch {
          resume = generateDummyResume();
        }
      }

      setGeneratedResume(resume);

      // Automatically generate ATS analysis
      const atsResult = getDummyATSAnalysis(resume);
      setAtsAnalysis(atsResult);
    } catch (err) {
      console.error("Error:", err);
      const resume = generateDummyResume();
      setGeneratedResume(resume);
      const atsResult = getDummyATSAnalysis(resume);
      setAtsAnalysis(atsResult);
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    const pdf = new jsPDF();
    pdf.setFont("Helvetica", "normal");
    let y = 10;

    const addLine = (text, offset = 10) => {
      pdf.text(text, 10, y);
      y += offset;
    };

    if (!generatedResume) return;

    addLine(`Name: ${generatedResume.name}`);
    addLine(`Email: ${generatedResume.email}`);
    addLine(`Title: ${generatedResume.title}`);
    addLine(`Summary: ${generatedResume.summary}`, 15);
    addLine("Skills: " + generatedResume.skills.join(", "), 15);
    addLine("Experience:", 10);
    generatedResume.experience.forEach((exp) => addLine(`- ${exp}`, 7));
    addLine("Education:", 10);
    generatedResume.education.forEach((edu) => addLine(`- ${edu}`, 7));
    addLine("Certifications:", 10);
    generatedResume.certifications.forEach((c) => addLine(`- ${c}`, 7));

    pdf.save(`${formData.name || "Dummy"}_Resume.pdf`);
  };

  return (
    <div className="resume-container">
      <h2>AI Resume Builder with ATS Checker</h2>
      <div className="form-section">
        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="education" placeholder="Education" onChange={handleChange} />
        <input name="skills" placeholder="Skills (comma-separated)" onChange={handleChange} />
        <textarea
          name="experience"
          placeholder="Work Experience (line by line)"
          onChange={handleChange}
        ></textarea>

        <button onClick={generateResume} disabled={loading}>
          {loading ? "Generating..." : "Generate Resume & Check ATS"}
        </button>
      </div>

      {generatedResume && (
        <div className="resume-output">
          <h3>Your Resume</h3>
          <div className="resume-card">
            <h2>{generatedResume.name}</h2>
            <p><strong>Title:</strong> {generatedResume.title}</p>
            <p><strong>Email:</strong> {generatedResume.email}</p>
            <p><strong>Summary:</strong> {generatedResume.summary}</p>

            <h4>Skills:</h4>
            <ul>{generatedResume.skills.map((s, i) => <li key={i}>{s}</li>)}</ul>

            <h4>Experience:</h4>
            <ul>{generatedResume.experience.map((e, i) => <li key={i}>{e}</li>)}</ul>

            <h4>Education:</h4>
            <ul>{generatedResume.education.map((e, i) => <li key={i}>{e}</li>)}</ul>

            <h4>Certifications:</h4>
            <ul>{generatedResume.certifications.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </div>
          <button onClick={downloadPDF}>Download PDF</button>
        </div>
      )}

      {atsAnalysis && (
        <div className="ats-results">
          <h3>ATS Analysis</h3>
          <p><strong>Score:</strong> {atsAnalysis.score}/100</p>
          <p><strong>Summary:</strong> {atsAnalysis.summary}</p>

          <h4>Strengths:</h4>
          <ul>{atsAnalysis.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>

          <h4>Weaknesses:</h4>
          <ul>{atsAnalysis.weaknesses.map((w, i) => <li key={i}>{w}</li>)}</ul>

          <h4>Suggestions:</h4>
          <ul>{atsAnalysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}</ul>

          <h4>Missing Keywords:</h4>
          <ul>{atsAnalysis.missingKeywords.map((k, i) => <li key={i}>{k}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
