import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* HERO */}
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About LearnPath</h1>
          <p>
            LearnPath is a modern learning platform that helps students and
            professionals build real-world skills through structured learning paths,
            progress tracking, and goal-based education.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-btn">Get Started</Link>
            <Link to="/login" className="secondary-btn">Login</Link>
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="stats-section">
        <div className="stat-card">
          <h2>10K+</h2>
          <p>Learners</p>
        </div>
        <div className="stat-card">
          <h2>500+</h2>
          <p>Courses</p>
        </div>
        <div className="stat-card">
          <h2>95%</h2>
          <p>Success Rate</p>
        </div>
      </div>

      {/* MISSION */}
      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          We aim to make learning structured, simple, and career-focused.
          Every learner deserves a clear path from beginner to professional.
        </p>
      </div>

      {/* FEATURES */}
      <div className="about-section">
        <h2>What LearnPath Offers</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>📚 Structured Learning</h3>
            <p>Step-by-step guided learning paths.</p>
          </div>

          <div className="feature-card">
            <h3>📊 Progress Tracking</h3>
            <p>Track your learning performance in real-time.</p>
          </div>

          <div className="feature-card">
            <h3>🎯 Career Focused</h3>
            <p>Learn skills that actually matter in industry.</p>
          </div>

          <div className="feature-card">
            <h3>💡 Smart Learning</h3>
            <p>Personalized learning experience for every user.</p>
          </div>
        </div>
      </div>

      {/* WHY SECTION */}
      <div className="highlight-section">
        <h2>Why LearnPath?</h2>
        <p>
          Unlike traditional platforms, LearnPath focuses on clarity, structure,
          and real skill-building instead of random content consumption.
        </p>
      </div>

      {/* CTA */}
      <div className="about-footer">
        <h2>Start Your Learning Journey Today</h2>
        <p>Join LearnPath and build your future with confidence.</p>

        <Link to="/register" className="footer-btn">
          Create Free Account
        </Link>
      </div>
    </div>
  );
};

export default About;






























































