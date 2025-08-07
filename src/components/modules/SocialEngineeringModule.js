import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const SocialEngineeringModule = () => {
  const content = {
    title: "Social Engineering",
    sections: [
      {
        title: "Understanding Social Engineering",
        content: `
Social engineering is the art of manipulating people into performing actions or divulging confidential information.

Key Concepts:
- Psychological manipulation
- Trust exploitation
- Information gathering
- Human vulnerability
- Security awareness
        `
      },
      {
        title: "Common Techniques",
        content: `
- Pretexting
- Baiting
- Quid pro quo
- Tailgating
- Phishing
- Vishing
- Impersonation
        `
      },
      {
        title: "Psychological Principles",
        content: `
- Authority
- Urgency
- Scarcity
- Social proof
- Reciprocity
- Trust
- Fear
        `
      },
      {
        title: "Prevention Strategies",
        content: `
- Security awareness training
- Verification procedures
- Access control
- Incident reporting
- Regular updates
- Team communication
- Documentation
        `
      },
      {
        title: "Best Practices",
        content: `
- Verify identities
- Question unusual requests
- Follow security protocols
- Report suspicious activity
- Maintain awareness
- Share knowledge
- Regular training
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is the main goal of social engineering?",
      options: [
        { text: "To improve computer security", isCorrect: false },
        { text: "To manipulate people into revealing information or performing actions", isCorrect: true },
        { text: "To fix technical issues", isCorrect: false },
        { text: "To update software", isCorrect: false }
      ],
      explanation: "Social engineering aims to manipulate people into revealing sensitive information or performing specific actions."
    },
    {
      question: "Which of the following is a common social engineering technique?",
      options: [
        { text: "Software updates", isCorrect: false },
        { text: "Pretexting", isCorrect: true },
        { text: "Data backup", isCorrect: false },
        { text: "System maintenance", isCorrect: false }
      ],
      explanation: "Pretexting is a common social engineering technique where attackers create a fabricated scenario to obtain information."
    },
    {
      question: "What should you do if you suspect a social engineering attempt?",
      options: [
        { text: "Ignore it", isCorrect: false },
        { text: "Report it to security personnel", isCorrect: true },
        { text: "Share it with colleagues", isCorrect: false },
        { text: "Respond to the request", isCorrect: false }
      ],
      explanation: "Suspicious social engineering attempts should be reported to security personnel for investigation."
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
          <Quiz questions={quizQuestions} moduleId="socialEngineering" />
        </div>
      </Accordion>
    </div>
  );
};

export default SocialEngineeringModule; 