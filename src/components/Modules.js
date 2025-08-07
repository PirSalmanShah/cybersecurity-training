import React from 'react';
import ModuleCard from './ModuleCard';
import { useProgress } from '../context/ProgressContext';

const modules = [
  { id: 'phishing', title: 'Phishing Awareness', description: 'Learn to identify and avoid phishing attempts through real-world examples', icon: '🎣', difficulty: 'Beginner', time: '45 min' },
  { id: 'passwords', title: 'Password Security', description: 'Create and manage secure passwords to protect your accounts', icon: '🔑', difficulty: 'Beginner', time: '30 min' },
  { id: 'webSecurity', title: 'Web Security Basics', description: 'Understand common web vulnerabilities like XSS and CSRF attacks', icon: '🌐', difficulty: 'Intermediate', time: '60 min' },
  { id: 'socialEngineering', title: 'Social Engineering Defense', description: 'Protect yourself from manipulation tactics used by cyber criminals', icon: '🎭', difficulty: 'Intermediate', time: '50 min' },
  { id: 'incidentResponse', title: 'Security Incident Response', description: 'Learn the steps to take when a security incident occurs', icon: '🚨', difficulty: 'Advanced', time: '65 min' },
  { id: 'csrf', title: 'CSRF Attack Prevention', description: 'Understand and protect against Cross-Site Request Forgery attacks', icon: '🔄', difficulty: 'Advanced', time: '50 min' },
  { id: 'xss', title: 'XSS Vulnerability Defense', description: 'Learn to prevent Cross-Site Scripting attacks in web applications', icon: '📜', difficulty: 'Advanced', time: '55 min' },
  { id: 'cloudSecurity', title: 'Cloud Security Fundamentals', description: 'Best practices for securing data and applications in the cloud', icon: '☁️', difficulty: 'Intermediate', time: '45 min' },
  { id: 'iotSecurity', title: 'IoT Security', description: 'Security considerations for Internet of Things devices', icon: '🔌', difficulty: 'Intermediate', time: '40 min' }
];

const Modules = () => {
  const { progress } = useProgress();

  return (
    <div className="modules-container">
      <h1>Training Modules</h1>
      <div className="module-grid">
        {modules.map(module => (
          <ModuleCard
            key={module.id}
            title={module.title}
            description={module.description}
            icon={module.icon}
            moduleId={module.id}
            difficulty={module.difficulty}
            time={module.time}
            progress={progress[module.id] || 0}
            status={progress[module.id] === 100 ? 'Completed' : ''}
          />
        ))}
      </div>
    </div>
  );
};

export default Modules; 