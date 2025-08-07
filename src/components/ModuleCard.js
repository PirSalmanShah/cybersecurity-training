import React from 'react';
import { useNavigate } from 'react-router-dom';

const difficultyColors = {
  Beginner: 'badge',
  Intermediate: 'badge intermediate',
  Advanced: 'badge advanced',
  Completed: 'badge completed'
};

function toRouteId(moduleId) {
  // Convert camelCase or PascalCase to kebab-case (hyphenated, lowercase)
  return moduleId
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

const ModuleCard = ({
  title,
  description,
  progress = 0,
  icon,
  moduleId,
  difficulty = 'Beginner',
  time = '',
  status = ''
}) => {
  const navigate = useNavigate();

  // Clamp progress between 0 and 100
  const safeProgress = Math.max(0, Math.min(100, Number(progress)));

  const handleContinueLearning = () => {
    const routeId = toRouteId(moduleId);
    navigate(`/module/${routeId}`);
  };

  return (
    <div className="module-card">
      {/* Badge for difficulty or status - now top right */}
      <div className="badge-wrapper">
        <span className={difficultyColors[difficulty] || 'badge'}>
          {status === 'Completed' ? 'Completed' : difficulty}
        </span>
      </div>
      {/* Icon or image */}
      <div className="module-icon">{icon}</div>
      {/* Title */}
      <div className="module-title">{title}</div>
      {/* Meta info */}
      <div className="module-meta">
        {difficulty && <span>{difficulty}</span>}
        {time && <span>{time}</span>}
      </div>
      {/* Description */}
      <div className="module-desc">{description}</div>
      {/* Progress bar */}
      <div className="progress-bar">
        <div className="progress" style={{ width: `${safeProgress}%` }} />
      </div>
      <div className="progress-label">{safeProgress}% Complete</div>
      {/* Button */}
      <button
        className={
          status === 'Completed'
            ? 'review-module'
            : safeProgress > 0
            ? 'continue-module'
            : 'start-module'
        }
        onClick={handleContinueLearning}
      >
        {status === 'Completed'
          ? 'Review Module'
          : safeProgress > 0
          ? 'Continue'
          : 'Start Module'}
      </button>
    </div>
  );
};

export default ModuleCard; 