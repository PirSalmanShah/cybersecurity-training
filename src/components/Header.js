import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const location = useLocation();
  const { getOverallProgress } = useProgress();
  const progress = getOverallProgress();

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">
          <h1>CyberSecurity Training</h1>
        </Link>
      </div>
      <nav className="nav">
        <ul>
          <li>
            <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/modules" className={location.pathname === '/modules' ? 'active' : ''}>
              Modules
            </Link>
          </li>
          <li>
            <Link to="/simulations" className={location.pathname === '/simulations' ? 'active' : ''}>
              Simulations
            </Link>
          </li>
        </ul>
      </nav>
      <div className="user-progress">
        <div className="progress-circle small">
          <span>{progress}%</span>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header; 