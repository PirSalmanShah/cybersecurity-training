import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome to Cybersecurity Training</h1>
        <p>Enhance your security awareness and protect yourself from cyber threats</p>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h2>Dashboard</h2>
          <p>Track your progress and continue your learning journey</p>
          <Link to="/dashboard" className="feature-button">
            Go to Dashboard
          </Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📚</div>
          <h2>Training Modules</h2>
          <p>Learn about phishing, password security, and common vulnerabilities</p>
          <Link to="/modules" className="feature-button">
            View Modules
          </Link>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🎮</div>
          <h2>Simulations</h2>
          <p>Practice with interactive security simulations</p>
          <Link to="/simulations" className="feature-button">
            Start Simulations
          </Link>
        </div>
      </div>

      <div className="quick-start">
        <h2>Quick Start Guide</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Complete Modules</h3>
            <p>Start with the Phishing Awareness module to learn about common threats</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Track Progress</h3>
            <p>Monitor your learning progress on the dashboard</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Practice Skills</h3>
            <p>Test your knowledge with interactive simulations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 