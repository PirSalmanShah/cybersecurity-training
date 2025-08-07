import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const WebSecurityModule = () => {
  const content = {
    title: "Web Security",
    sections: [
      {
        title: "Understanding Web Security",
        content: `
Web security involves protecting websites and web applications from various cyber threats.

Key Concepts:
- Authentication
- Authorization
- Data protection
- Secure communication
- Input validation
        `
      },
      {
        title: "Common Web Vulnerabilities",
        content: `
- SQL Injection
- Cross-Site Scripting (XSS)
- Cross-Site Request Forgery (CSRF)
- Broken Authentication
- Sensitive Data Exposure
- Security Misconfiguration
- Insufficient Logging
        `
      },
      {
        title: "Security Measures",
        content: `
- HTTPS implementation
- Input validation
- Output encoding
- Access control
- Session management
- Error handling
- Security headers
        `
      },
      {
        title: "Best Practices",
        content: `
- Regular updates
- Security testing
- Code reviews
- Access control
- Monitoring
- Documentation
- Training
        `
      },
      {
        title: "Implementation Guidelines",
        content: `
- Use secure frameworks
- Implement HTTPS
- Validate input
- Encode output
- Manage sessions
- Control access
- Monitor activity
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is the primary goal of web security?",
      options: [
        { text: "To make websites load faster", isCorrect: false },
        { text: "To protect websites and web applications from cyber threats", isCorrect: true },
        { text: "To improve website design", isCorrect: false },
        { text: "To reduce server costs", isCorrect: false }
      ],
      explanation: "Web security aims to protect websites and web applications from various cyber threats and attacks."
    },
    {
      question: "Which of the following is a common web vulnerability?",
      options: [
        { text: "Fast loading times", isCorrect: false },
        { text: "Cross-Site Scripting (XSS)", isCorrect: true },
        { text: "High bandwidth", isCorrect: false },
        { text: "Good user interface", isCorrect: false }
      ],
      explanation: "Cross-Site Scripting (XSS) is a common web vulnerability that allows attackers to inject malicious scripts."
    },
    {
      question: "What is an important security measure for web applications?",
      options: [
        { text: "Disabling security features", isCorrect: false },
        { text: "Implementing HTTPS", isCorrect: true },
        { text: "Using weak passwords", isCorrect: false },
        { text: "Ignoring updates", isCorrect: false }
      ],
      explanation: "HTTPS implementation is crucial for securing data transmission between users and web applications."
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
          <Quiz questions={quizQuestions} moduleId="webSecurity" />
        </div>
      </Accordion>
    </div>
  );
};

export default WebSecurityModule; 