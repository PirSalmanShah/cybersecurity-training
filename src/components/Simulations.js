import React from 'react';
import { Link } from 'react-router-dom';

const simulations = [
  {
    title: 'Phishing Simulation',
    description: 'Test your ability to spot phishing emails in a safe environment.',
    to: '/simulation/phishing',
  },
  {
    title: 'XSS Demo',
    description: 'Experiment with Cross-Site Scripting (XSS) attacks and learn how to prevent them.',
    to: '/simulation/xss',
  },
  {
    title: 'CSRF Demo',
    description: 'See how Cross-Site Request Forgery (CSRF) attacks work and how protection mechanisms stop them.',
    to: '/simulation/csrf',
  },
  {
    title: 'SQL Injection Demo',
    description: 'Learn how SQL Injection attacks work and how parameterized queries prevent them.',
    to: '/simulation/sqli',
  },
];

const Simulations = () => (
  <div className="simulations-container">
    <h1>Interactive Simulations</h1>
    <div className="simulations-grid">
      {simulations.map((sim, idx) => (
        <div className="simulation-card" key={idx}>
          <h2>{sim.title}</h2>
          <p>{sim.description}</p>
          <Link className="simulation-button" to={sim.to}>
            Start {sim.title}
          </Link>
        </div>
      ))}
    </div>
  </div>
);

export default Simulations; 