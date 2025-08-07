import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const XSSModule = () => {
  const content = {
    title: "Cross-Site Scripting (XSS)",
    sections: [
      {
        title: "Understanding XSS",
        content: `
XSS is a type of injection attack where malicious scripts are injected into trusted websites.

Key Concepts:
- Script injection
- Client-side execution
- Data theft
- Session hijacking
- Browser security
        `
      },
      {
        title: "Types of XSS",
        content: `
1. Stored XSS (Persistent)
- Malicious script stored in database
- Executes when page loads
- Affects multiple users

2. Reflected XSS (Non-persistent)
- Script in URL or form input
- Executes immediately
- Affects single user

3. DOM-based XSS
- Client-side execution
- No server interaction
- Browser-based attack
        `
      },
      {
        title: "XSS Prevention",
        content: `
- Input validation
- Output encoding
- Content Security Policy (CSP)
- HttpOnly cookies
- XSS filters
- Secure coding practices
- Regular testing
        `
      },
      {
        title: "Best Practices",
        content: `
- Validate all input
- Encode all output
- Use security headers
- Implement CSP
- Regular updates
- Security testing
- Documentation
        `
      },
      {
        title: "Implementation Guidelines",
        content: `
- Use secure frameworks
- Validate input
- Encode output
- Set security headers
- Monitor activity
- Test regularly
- Update systems
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is Cross-Site Scripting (XSS)?",
      options: [
        { text: "A way to style websites", isCorrect: false },
        { text: "An attack that injects malicious scripts into web pages", isCorrect: true },
        { text: "A method to optimize website performance", isCorrect: false },
        { text: "A type of database query", isCorrect: false }
      ],
      explanation: "XSS attacks inject malicious scripts into web pages viewed by other users, potentially stealing their data or performing actions on their behalf."
    },
    {
      question: "Which of the following is a type of XSS attack?",
      options: [
        { text: "Stored XSS", isCorrect: true },
        { text: "Database XSS", isCorrect: false },
        { text: "Server XSS", isCorrect: false },
        { text: "Network XSS", isCorrect: false }
      ],
      explanation: "Stored XSS is a type of attack where malicious scripts are permanently stored in the target website's database."
    },
    {
      question: "What is an effective way to prevent XSS attacks?",
      options: [
        { text: "Disabling JavaScript", isCorrect: false },
        { text: "Input validation and output encoding", isCorrect: true },
        { text: "Using longer passwords", isCorrect: false },
        { text: "Increasing server speed", isCorrect: false }
      ],
      explanation: "Input validation and output encoding are key methods to prevent XSS attacks by ensuring data is properly sanitized."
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
          <Quiz questions={quizQuestions} moduleId="xss" />
        </div>
      </Accordion>
    </div>
  );
};

export default XSSModule; 