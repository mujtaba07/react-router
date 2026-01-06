import React from 'react';
import './Contactus.css';

export const Contactus = () => {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p className="intro">
          Have questions or feedback? Fill out the form below and we’ll get back to you.
        </p>

        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="Enter your name" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Write your message..." required></textarea>
          </div>

          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>

      <div className="contact-info">
        <h3>Our Office</h3>
        <p>Mumbai, India</p>
        <p>Email: support@myapp.com</p>
        <p>Phone: +91 98765 43210</p>
      </div>
    </div>
  );
};
export default Contactus;