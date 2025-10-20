import React, { useState } from "react";
import jsPDF from "jspdf";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import mammoth from "mammoth";
import "../src/styles/ATSChecker.css";

const ATSChecker = () => {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.15.349/pdf.worker.min.js";

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      let text = "";

      if (file.type === "application/pdf") {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item) => item.str).join(" ") + "\n";
        }
      } else if (file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else if (file.type === "text/plain") {
        text = await file.text();
      } else {
        alert("Unsupported file type! Upload PDF, DOCX, or TXT.");
        return;
      }

      setResumeText(text);
      setJobDescription(text); // Show file content in textarea
    } catch (err) {
      console.error("Error reading file:", err);
      alert("Error reading file. Make sure it's a valid PDF, TXT, or DOCX.");
    }
  };

  const analyzeResume = async () => {
    if (!resumeText) {
      alert("Please upload a resume first!");
      return;
    }

    setLoading(true);
    setAnalysis(null);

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
                "You are an expert ATS evaluator. Analyze resumes and provide structured JSON feedback.",
            },
            {
              role: "user",
              content: `Analyze this resume against the following job description (if provided): "${jobDescription}". Return a JSON in this format: 
              {
                score: 0-100,
                summary: "",
                strengths: [],
                weaknesses: [],
                suggestions: [],
                missingKeywords: []
              }
              Resume: ${resumeText}`,
            },
          ],
        }),
      });

      const data = await response.json();
      const feedback = data.choices?.[0]?.message?.content || "";

      let parsed;
      try {
        parsed = JSON.parse(feedback);
      } catch {
        // API returned non-JSON text → treat as failure
        throw new Error("OpenAI API did not return valid JSON.");
      }

      setAnalysis(parsed);
    } catch (err) {
      console.error("OpenAI API failed:", err);
      alert(
        "OpenAI API failed. Showing dummy ATS score and analysis for demo purposes."
      );
      // Only generate dummy when API fails
      setAnalysis({
        score: Math.floor(Math.random() * 41) + 60, // 60-100
        summary: "This is a dummy ATS analysis because API failed.",
        strengths: ["Good formatting", "Relevant experience"],
        weaknesses: ["Missing keywords", "No quantified metrics"],
        suggestions: ["Add more action verbs", "Include keywords from JD"],
        missingKeywords: ["JavaScript", "React", "CSS"],
      });
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!analysis) return;
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("ATS Resume Analysis Report", 20, 20);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");

    if (analysis?.score) doc.text(`ATS Score: ${analysis.score}/100`, 20, 40);
    if (analysis?.summary) doc.text(`Summary: ${analysis.summary}`, 20, 55, { maxWidth: 170 });

    let y = 70;
    const addList = (title, items) => {
      if (items && items.length > 0) {
        doc.text(title, 20, y);
        y += 7;
        items.forEach((item) => {
          doc.text(`- ${item}`, 25, y);
          y += 7;
        });
        y += 5;
      }
    };

    addList("✅ Strengths:", analysis?.strengths);
    addList("⚠️ Weaknesses:", analysis?.weaknesses);
    addList("💡 Suggestions:", analysis?.suggestions);
    addList("🔍 Missing Keywords:", analysis?.missingKeywords);

    doc.save("ATS_Resume_Report.pdf");
  };

  return (
    <div className="ats-checker">
      <h2>ATS Resume Checker</h2>
      <p>Upload your resume to get an ATS score, keyword match, and suggestions.</p>

      <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileUpload} />
      <textarea
        className="job-description"
        placeholder="Paste target job description here (optional)..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <div className="actions">
        <button onClick={analyzeResume} disabled={loading}>
          {loading ? "Analyzing..." : "Check Resume ATS Score"}
        </button>
        {analysis && <button onClick={downloadPDF}>📄 Download Report</button>}
      </div>

      {analysis && (
        <div className="ats-results">
          <div className="score-meter">
            <svg className="circular-chart" viewBox="0 0 36 36">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6a11cb" />
                  <stop offset="100%" stopColor="#2575fc" />
                </linearGradient>
              </defs>
              <path
                className="circle-bg"
                d="M18 2.0845
                   a 15.9155 15.9155 0 0 1 0 31.831
                   a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="circle-progress"
                strokeDasharray={`${analysis.score}, 100`}
                d="M18 2.0845
                   a 15.9155 15.9155 0 0 1 0 31.831
                   a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">{analysis.score}/100</text>
            </svg>
          </div>

          {analysis.summary && <p><strong>Summary:</strong> {analysis.summary}</p>}

          {analysis.strengths && (
            <div>
              <h3>✅ Strengths</h3>
              <ul>{analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
          )}

          {analysis.weaknesses && (
            <div>
              <h3>⚠️ Weaknesses</h3>
              <ul>{analysis.weaknesses.map((w, i) => <li key={i}>{w}</li>)}</ul>
            </div>
          )}

          {analysis.suggestions && (
            <div>
              <h3>💡 Suggestions</h3>
              <ul>{analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}</ul>
            </div>
          )}

          {analysis.missingKeywords && (
            <div>
              <h3>🔍 Missing Keywords</h3>
              <ul>{analysis.missingKeywords.map((k, i) => <li key={i}>{k}</li>)}</ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ATSChecker;
