import React, { useState } from 'react';

const Accordion = ({ title, children, isOpen = false }) => {
  const [isExpanded, setIsExpanded] = useState(isOpen);

  return (
    <div className="accordion">
      <button
        className={`accordion-header ${isExpanded ? 'expanded' : ''}`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span>{title}</span>
        <span className="accordion-icon">{isExpanded ? '−' : '+'}</span>
      </button>
      <div className={`accordion-content ${isExpanded ? 'expanded' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default Accordion; 