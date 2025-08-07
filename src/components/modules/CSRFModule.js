import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const CSRFModule = () => {
  const content = {
    title: "Cross-Site Request Forgery (CSRF)",
    sections: [
      {
        title: "Understanding CSRF",
        content: `
CSRF is an attack that forces authenticated users to execute unwanted actions on a website where they're currently authenticated.

Key Concepts:
- Session-based attacks
- State-changing requests
- Authentication bypass
- Same-origin policy
        `
      },
      {
        title: "How CSRF Works",
        content: `
1. User logs into a legitimate website
2. Attacker tricks user into visiting malicious site
3. Malicious site sends request to legitimate site
4. Request includes user's session cookies
5. Legitimate site processes request as if from user
        `
      },
      {
        title: "Common CSRF Vulnerabilities",
        content: `
- State-changing operations without CSRF tokens
- Predictable request parameters
- Missing or weak validation
- Insufficient session management
- Cross-origin requests without proper checks
        `
      },
      {
        title: "Preventing CSRF Attacks",
        content: `
- Implement CSRF tokens
- Use SameSite cookie attribute
- Validate request origin
- Implement double-submit cookie pattern
- Use custom request headers
        `
      },
      {
        title: "Best Practices",
        content: `
- Always use CSRF tokens for state-changing operations
- Implement proper session management
- Use secure cookie attributes
- Validate request headers
- Keep frameworks and libraries updated
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is the primary goal of a CSRF attack?",
      options: [
        { text: "Steal user credentials", isCorrect: false },
        { text: "Force authenticated users to perform unwanted actions", isCorrect: true },
        { text: "Inject malicious code", isCorrect: false },
        { text: "Bypass authentication", isCorrect: false }
      ],
      explanation: "CSRF attacks aim to make authenticated users perform actions they didn't intend to."
    },
    {
      question: "Which of the following is an effective CSRF prevention method?",
      options: [
        { text: "Using CSRF tokens", isCorrect: true },
        { text: "Storing sensitive data in cookies", isCorrect: false },
        { text: "Disabling JavaScript", isCorrect: false },
        { text: "Using GET requests for all operations", isCorrect: false }
      ],
      explanation: "CSRF tokens are a primary defense mechanism against CSRF attacks."
    },
    {
      question: "What makes a request vulnerable to CSRF?",
      options: [
        { text: "The request includes user credentials", isCorrect: false },
        { text: "The request can change server state without proper validation", isCorrect: true },
        { text: "The request is sent over HTTP", isCorrect: false },
        { text: "The request includes cookies", isCorrect: false }
      ],
      explanation: "State-changing requests without proper CSRF protection are vulnerable."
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
          <Quiz questions={quizQuestions} moduleId="csrf" />
        </div>
      </Accordion>
    </div>
  );
};

export default CSRFModule; 