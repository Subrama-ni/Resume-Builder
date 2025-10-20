import React, { useState } from "react";
import "./../src/styles/ResumeBuilder.css";

function ResumeForm({ onGenerate }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    education: "",
    experience: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    onGenerate(formData);
  };

  return (
    <div className="form-container">
      <h2>Build Your Resume</h2>
      <input name="name" placeholder="Full Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <textarea
        name="education"
        placeholder="Education Details"
        onChange={handleChange}
      />
      <textarea
        name="experience"
        placeholder="Experience Details"
        onChange={handleChange}
      />
      <textarea
        name="skills"
        placeholder="List your skills (comma-separated)"
        onChange={handleChange}
      />
      <button onClick={handleGenerate}>Generate AI Resume</button>
    </div>
  );
}

export default ResumeForm;
