import React from "react";
import "./Profile.css";

const UserProfile = () => {
  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <img
            src="https://via.placeholder.com/120"
            alt="User Avatar"
            className="profile-avatar"
          />
          <h2 className="profile-name">Mustafa Sayyed</h2>
          <p className="profile-role">Frontend Developer @ Accenture</p>
        </div>

        <div className="profile-details">
          <h3>About Me</h3>
          <p>
            Passionate AEM Frontend Developer with 3+ years of experience in
            building responsive components and marketing microsites. Currently
            pivoting into Marketing Operations and Web Development.
          </p>
        </div>

        <div className="profile-info">
          <h3>Details</h3>
          <ul>
            <li><strong>Email:</strong> mustafa@example.com</li>
            <li><strong>Location:</strong> Mumbai, India</li>
            <li><strong>Phone:</strong> +91 98765 43210</li>
          </ul>
        </div>

        <div className="profile-skills">
          <h3>Skills</h3>
          <div className="skills-list">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>jQuery</span>
            <span>AEM</span>
            <span>React</span>
            <span>Redux</span>
            <span>NextJs</span>
            <span>SEO</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;