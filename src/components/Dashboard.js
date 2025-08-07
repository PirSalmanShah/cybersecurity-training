import React from 'react';
import ModuleCard from './ModuleCard';
import { useProgress } from '../context/ProgressContext';

const Dashboard = () => {
  const { progress, getOverallProgress } = useProgress();
  const overallProgress = getOverallProgress();

  // Example module data with difficulty, time, and status
  const modules = [
    {
      id: 'phishing',
      title: 'Phishing Awareness',
      description: 'Learn to identify and prevent phishing attacks.',
      progress: progress.phishing,
      icon: '🎣',
      difficulty: 'Beginner',
      time: '45 min',
      status: progress.phishing === 100 ? 'Completed' : ''
    },
    {
      id: 'passwords',
      title: 'Password Security',
      description: 'Master the art of creating and managing secure passwords.',
      progress: progress.passwords,
      icon: '🔑',
      difficulty: 'Beginner',
      time: '30 min',
      status: progress.passwords === 100 ? 'Completed' : ''
    },
    {
      id: 'vulnerabilities',
      title: 'Web Vulnerabilities',
      description: 'Understand common web security vulnerabilities and their prevention.',
      progress: progress.vulnerabilities,
      icon: '🛡️',
      difficulty: 'Intermediate',
      time: '60 min',
      status: progress.vulnerabilities === 100 ? 'Completed' : ''
    },
    {
      id: 'webSecurity',
      title: 'Web Security Basics',
      description: 'Learn fundamental web security concepts and best practices.',
      progress: progress.webSecurity,
      icon: '🌐',
      difficulty: 'Intermediate',
      time: '60 min',
      status: progress.webSecurity === 100 ? 'Completed' : ''
    },
    {
      id: 'socialEngineering',
      title: 'Social Engineering Defense',
      description: 'Protect against social engineering attacks and manipulation.',
      progress: progress.socialEngineering,
      icon: '🎭',
      difficulty: 'Intermediate',
      time: '50 min',
      status: progress.socialEngineering === 100 ? 'Completed' : ''
    },
    {
      id: 'incidentResponse',
      title: 'Security Incident Response',
      description: 'Learn how to handle and respond to security incidents effectively.',
      progress: progress.incidentResponse,
      icon: '🚨',
      difficulty: 'Advanced',
      time: '65 min',
      status: progress.incidentResponse === 100 ? 'Completed' : ''
    },
    {
      id: 'csrf',
      title: 'CSRF Attack Prevention',
      description: 'Understand and prevent Cross-Site Request Forgery attacks.',
      progress: progress.csrf,
      icon: '🔄',
      difficulty: 'Advanced',
      time: '50 min',
      status: progress.csrf === 100 ? 'Completed' : ''
    },
    {
      id: 'xss',
      title: 'XSS Vulnerability Defense',
      description: 'Learn to prevent Cross-Site Scripting vulnerabilities.',
      progress: progress.xss,
      icon: '📜',
      difficulty: 'Advanced',
      time: '55 min',
      status: progress.xss === 100 ? 'Completed' : ''
    },
    {
      id: 'cloudSecurity',
      title: 'Cloud Security Fundamentals',
      description: 'Master cloud security concepts and best practices.',
      progress: progress.cloudSecurity,
      icon: '☁️',
      difficulty: 'Intermediate',
      time: '45 min',
      status: progress.cloudSecurity === 100 ? 'Completed' : ''
    },
    {
      id: 'iotSecurity',
      title: 'IoT Security',
      description: 'Learn to secure Internet of Things devices and networks.',
      progress: progress.iotSecurity,
      icon: '🔌',
      difficulty: 'Intermediate',
      time: '40 min',
      status: progress.iotSecurity === 100 ? 'Completed' : ''
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="progress-summary">
          <h2>Overall Progress</h2>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${overallProgress}%` }} />
          </div>
          <div className="progress-label">{overallProgress}%</div>
        </div>
        <div className="achievements">
          <h2>Achievements</h2>
          <div>🏅 0 / 4 Badges earned</div>
        </div>
        <div className="next-module">
          <h2>Next Module</h2>
          <div>Password Security</div>
          <div>30 min remaining</div>
        </div>
      </div>
      <div className="module-grid">
        {modules.map(module => (
          <ModuleCard
            key={module.id}
            title={module.title}
            description={module.description}
            progress={module.progress}
            icon={module.icon}
            moduleId={module.id}
            difficulty={module.difficulty}
            time={module.time}
            status={module.status}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard; 