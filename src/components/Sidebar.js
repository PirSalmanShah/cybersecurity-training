import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const modules = [
    { id: 'phishing', title: 'Phishing Awareness', progress: 80 },
    { id: 'passwords', title: 'Password Security', progress: 65 },
    { id: 'vulnerabilities', title: 'Common Vulnerabilities', progress: 45 }
  ];

  return (
    <aside className="sidebar">
      <div className="module-list">
        <h3>Training Modules</h3>
        {modules.map(module => (
          <div key={module.id} className="module-item">
            <Link 
              to={`/module/${module.id}`}
              className={location.pathname === `/module/${module.id}` ? 'active' : ''}
            >
              {module.title}
            </Link>
            <div className="progress-bar">
              <div 
                className="progress" 
                style={{ width: `${module.progress}%` }}
              />
            </div>
            <span>{module.progress}%</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar; 