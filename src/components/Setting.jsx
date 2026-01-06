import React, { useState } from "react";
import "./Settings.css";
import { useContext } from 'react';
import { userContext } from '../App'
const Settings = () => {
  const [theme, setTheme] = useState('light');
  const usercontextData = useContext(userContext);

  return (
    <div className={`settings-page ${theme}`}>
      <div className="settings-container">
        <h2>Settings</h2>
        <p className="intro">
          Manage your account, preferences, and security options below.
        </p>

        {/* Account Settings */}
        <section className="settings-section">
          <h3>Account Settings</h3>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" defaultValue={usercontextData.name} />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" defaultValue={usercontextData.email} />
          </div>
          <button className="save-btn">Save Changes</button>
        </section>

        {/* Preferences */}
        <section className="settings-section">
          <h3>Preferences</h3>
          <div className="form-group">
            <label>Theme</label>
            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <div className="form-group">
            <label>Language</label>
            <select>
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
            </select>
          </div>
          <button className="save-btn">Update Preferences</button>
        </section>

        {/* Security */}
        <section className="settings-section">
          <h3>Security</h3>
          <div className="form-group">
            <label htmlFor="password">Change Password</label>
            <input type="password" id="password" placeholder="Enter new password" />
          </div>
          <div className="form-group">
            <label htmlFor="2fa">Two-Factor Authentication</label>
            <select id="2fa">
              <option>Enabled</option>
              <option>Disabled</option>
            </select>
          </div>
          <button className="save-btn danger">Update Security</button>
        </section>
      </div>
    </div>
  );
};

export default Settings;