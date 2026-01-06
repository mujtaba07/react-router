import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Portfolio</h1>
        <p>
          Learn, grow, and build your future with our curated courses and
          resources.
        </p>
        <div className="hero-buttons">
          <button className="btn primary" onClick={() => navigate("/about")}>
            Learn More
          </button>
          <button className="btn secondary" onClick={() => navigate("/dashboard")}>
            Go to Dashboard
          </button>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses">
        <h2>Popular Courses</h2>
        <div className="course-slider">
          <div className="course-card">
            <img src="https://via.placeholder.com/250x150" alt="Course 1" />
            <h3>React Fundamentals</h3>
            <p>Master the basics of React and build dynamic web apps.</p>
          </div>
          <div className="course-card">
            <img src="https://via.placeholder.com/250x150" alt="Course 2" />
            <h3>Advanced JavaScript</h3>
            <p>Dive deeper into ES6+, async programming, and performance tips.</p>
          </div>
          <div className="course-card">
            <img src="https://via.placeholder.com/250x150" alt="Course 3" />
            <h3>Frontend with AEM</h3>
            <p>Learn to build responsive components and marketing pages in AEM.</p>
          </div>
          <div className="course-card">
            <img src="https://via.placeholder.com/250x150" alt="Course 4" />
            <h3>SEO & Analytics</h3>
            <p>Boost visibility and track performance with modern SEO strategies.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;