import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const IncidentResponseModule = () => {
  const content = {
    title: "Incident Response",
    sections: [
      {
        title: "Understanding Incident Response",
        content: `
Incident response is the organized approach to addressing and managing the aftermath of a security breach or attack.

Key Concepts:
- Preparation
- Identification
- Containment
- Eradication
- Recovery
- Lessons Learned
        `
      },
      {
        title: "Incident Response Lifecycle",
        content: `
1. Preparation
- Develop response plan
- Train team members
- Set up monitoring
- Create communication channels

2. Identification
- Detect incidents
- Assess severity
- Document findings
- Alert stakeholders

3. Containment
- Isolate affected systems
- Prevent spread
- Preserve evidence
- Document actions
        `
      },
      {
        title: "Response Procedures",
        content: `
- Follow incident response plan
- Document all actions
- Maintain chain of custody
- Communicate effectively
- Preserve evidence
- Coordinate with stakeholders
        `
      },
      {
        title: "Post-Incident Activities",
        content: `
- Conduct root cause analysis
- Update security measures
- Review response effectiveness
- Update documentation
- Implement lessons learned
- Improve incident response plan
        `
      },
      {
        title: "Best Practices",
        content: `
- Regular training and drills
- Clear communication channels
- Updated documentation
- Regular plan reviews
- Team coordination
- Evidence preservation
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is the first step in the incident response lifecycle?",
      options: [
        { text: "Containment", isCorrect: false },
        { text: "Preparation", isCorrect: true },
        { text: "Identification", isCorrect: false },
        { text: "Recovery", isCorrect: false }
      ],
      explanation: "Preparation is the first step, involving planning, training, and setting up necessary tools and procedures."
    },
    {
      question: "Why is documentation important during incident response?",
      options: [
        { text: "To increase response time", isCorrect: false },
        { text: "To maintain a record of actions and preserve evidence", isCorrect: true },
        { text: "To reduce team communication", isCorrect: false },
        { text: "To avoid legal issues", isCorrect: false }
      ],
      explanation: "Documentation helps track actions taken, preserve evidence, and improve future responses."
    },
    {
      question: "What is the purpose of containment in incident response?",
      options: [
        { text: "To delete all affected systems", isCorrect: false },
        { text: "To prevent the incident from spreading and causing more damage", isCorrect: true },
        { text: "To identify the attacker", isCorrect: false },
        { text: "To restore systems immediately", isCorrect: false }
      ],
      explanation: "Containment aims to limit the impact of the incident and prevent further damage."
    }
  ];

  return (
    <div className="module-content">
      <h1>{content.title}</h1>
      
      {content.sections.map((section, index) => (
        <Accordion key={index} title={section.title}>
          <div className="content-block">
            {section.content.split('\n').map((paragraph, i) => (
              <p key={i}>{paragraph.trim()}</p>
            ))}
          </div>
        </Accordion>
      ))}

      <Accordion title="Knowledge Check">
        <div className="quiz-container">
          <Quiz questions={quizQuestions} moduleId="incidentResponse" />
        </div>
      </Accordion>
    </div>
  );
};

export default IncidentResponseModule; 