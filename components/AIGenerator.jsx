import React, { useState } from "react";

const AIGenerator = ({ userData, onResult }) => {
  const [loading, setLoading] = useState(false);

  const handleAIResume = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are an expert resume builder. Create ATS-friendly, professional resumes in clean language.",
            },
            {
              role: "user",
              content: `Generate a professional resume for:
              Name: ${userData.name}
              Email: ${userData.email}
              Education: ${userData.education}
              Experience: ${userData.experience}
              Skills: ${userData.skills}
              Format it like a real resume with sections.`,
            },
          ],
        }),
      });

      const data = await response.json();
      const resumeText = data.choices?.[0]?.message?.content || "Error generating resume.";
      onResult(resumeText);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-generator">
      <button onClick={handleAIResume} disabled={loading}>
        {loading ? "Generating..." : "Generate with AI"}
      </button>
    </div>
  );
};

export default AIGenerator;
