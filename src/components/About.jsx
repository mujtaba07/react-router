import React from "react";
import { useNavigate } from "react-router-dom";
import "./About.css";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <div className="about-container">
        <h2>About Us</h2>
        <p className="about-text">
          Welcome to <strong>MyApp</strong> — a platform built to simplify
          workflows and empower developers with modern tools. Our mission is to
          bridge technology and creativity, helping teams achieve more with less
          effort.
        </p>

        <div className="button-group">
          <button className="nav-btn primary" onClick={() => navigate("/")}>
            ⬅ Back to Home
          </button>
          <button
            className="nav-btn secondary"
            onClick={() => navigate("/dashboard")}
          >
            🚀 Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;