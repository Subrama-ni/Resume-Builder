import React from "react";

function ResumePreview({ text }) {
  return (
    <div className="resume-preview">
      <h2>Resume Preview</h2>
      <pre>{text}</pre>
    </div>
  );
}

export default ResumePreview;
