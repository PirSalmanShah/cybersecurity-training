import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const VulnerabilitiesModule = () => {
  const content = {
    title: "Security Vulnerabilities",
    sections: [
      {
        title: "Understanding Vulnerabilities",
        content: `
Security vulnerabilities are weaknesses in systems that can be exploited by attackers.

Key Concepts:
- Software bugs
- Configuration errors
- Design flaws
- Implementation issues
- Zero-day vulnerabilities
        `
      },
      {
        title: "Common Vulnerabilities",
        content: `
- SQL Injection
- Cross-Site Scripting (XSS)
- Buffer Overflow
- Race Conditions
- Authentication Bypass
- Insecure Direct Object References
- Security Misconfiguration
        `
      },
      {
        title: "Vulnerability Management",
        content: `
- Regular scanning
- Risk assessment
- Patch management
- Configuration review
- Security testing
- Incident response
- Documentation
        `
      },
      {
        title: "Prevention Strategies",
        content: `
- Secure coding practices
- Regular updates
- Security testing
- Access control
- Monitoring
- Documentation
- Training
        `
      },
      {
        title: "Best Practices",
        content: `
- Regular vulnerability scanning
- Timely patching
- Security assessments
- Code reviews
- Configuration management
- Incident response
- Documentation
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is a security vulnerability?",
      options: [
        { text: "A security feature", isCorrect: false },
        { text: "A weakness that can be exploited by attackers", isCorrect: true },
        { text: "A type of firewall", isCorrect: false },
        { text: "A security update", isCorrect: false }
      ],
      explanation: "A security vulnerability is a weakness in a system that can be exploited by attackers to compromise security."
    },
    {
      question: "Which of the following is a common vulnerability?",
      options: [
        { text: "Strong encryption", isCorrect: false },
        { text: "SQL Injection", isCorrect: true },
        { text: "Firewall protection", isCorrect: false },
        { text: "Access control", isCorrect: false }
      ],
      explanation: "SQL Injection is a common vulnerability that allows attackers to manipulate database queries."
    },
    {
      question: "What is the first step in vulnerability management?",
      options: [
        { text: "Ignore vulnerabilities", isCorrect: false },
        { text: "Regular vulnerability scanning", isCorrect: true },
        { text: "Delete affected systems", isCorrect: false },
        { text: "Disable security features", isCorrect: false }
      ],
      explanation: "Regular vulnerability scanning is the first step in identifying and managing security vulnerabilities."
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
          <Quiz questions={quizQuestions} moduleId="vulnerabilities" />
        </div>
      </Accordion>
    </div>
  );
};

export default VulnerabilitiesModule; 