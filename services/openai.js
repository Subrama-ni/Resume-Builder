import axios from "axios";

const OPENAI_API_KEY = "YOUR_OPENAI_API_KEY"; // Replace with your key

export const generateAISummary = async ({ name, education, skills, experience }) => {
  const prompt = `
  Create a professional, concise resume summary for:
  Name: ${name}
  Education: ${education}
  Skills: ${skills.join(", ")}
  Experience: ${experience || "N/A"}
  Make it ATS-friendly, professional, and concise (50-70 words).
  `;

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 150
      },
      { headers: { Authorization: `Bearer ${OPENAI_API_KEY}` } }
    );

    return response.data.choices[0].message.content.trim();
  } catch (err) {
    console.error("OpenAI Summary Error:", err);
    return "Professional summary could not be generated.";
  }
};

export const suggestSkills = async ({ education, summary }) => {
  const prompt = `
  Based on the following education and summary, suggest 5-10 relevant skills that would improve the resume:
  Education: ${education}
  Summary: ${summary}
  Return skills as a comma-separated list.
  `;

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 60
      },
      { headers: { Authorization: `Bearer ${OPENAI_API_KEY}` } }
    );

    const skillsString = response.data.choices[0].message.content.trim();
    return skillsString.split(",").map((s) => s.trim());
  } catch (err) {
    console.error("OpenAI Skills Error:", err);
    return [];
  }
};
