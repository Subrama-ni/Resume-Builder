import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "../components/Dashboard";
import AIResumeBuilder from "../pages/AIResumeBuilder";
import Navbar from "../components/Navbar";
import "../index.css";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/builder" element={<AIResumeBuilder />} />
      </Routes>
    </Router>
  );
}
