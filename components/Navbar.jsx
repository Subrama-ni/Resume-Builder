import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">AI Resume Builder</div>
      <div className="links">
        <Link to="/">Dashboard</Link>
        <Link to="/builder">Create Resume</Link>
      </div>
    </nav>
  );
}
