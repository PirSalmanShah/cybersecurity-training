import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const PhishingModule = () => {
  const content = {
    title: "Phishing Awareness",
    sections: [
      {
        title: "Understanding Phishing",
        content: `
Phishing is a type of social engineering attack where attackers impersonate legitimate entities to steal sensitive information.

Key Concepts:
- Email spoofing
- Social engineering
- Malicious links
- Data theft
- Identity fraud
        `
      },
      {
        title: "Types of Phishing",
        content: `
Common types of phishing:
- Email phishing
- Spear phishing
- Whaling
- Smishing (SMS)
- Vishing (Voice)
- Clone phishing
        `
      },
      {
        title: "Identifying Phishing Attempts",
        content: `
Warning signs:
- Urgent or threatening language
- Suspicious sender addresses
- Poor grammar and spelling
- Unusual requests
- Generic greetings
- Suspicious links or attachments
        `
      },
      {
        title: "Prevention Strategies",
        content: `
- Verify sender information
- Check URLs carefully
- Don't click suspicious links
- Use multi-factor authentication
- Keep software updated
- Report suspicious emails
        `
      },
      {
        title: "Best Practices",
        content: `
- Regular security training
- Email filtering
- URL scanning
- Incident reporting
- Security awareness
- Regular updates
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is the primary goal of a phishing attack?",
      options: [
        { text: "To improve email security", isCorrect: false },
        { text: "To steal sensitive information or credentials", isCorrect: true },
        { text: "To send spam emails", isCorrect: false },
        { text: "To test email systems", isCorrect: false }
      ],
      explanation: "Phishing attacks aim to steal sensitive information or credentials through deception."
    },
    {
      question: "Which of the following is a red flag for a phishing email?",
      options: [
        { text: "Professional formatting", isCorrect: false },
        { text: "Urgent or threatening language", isCorrect: true },
        { text: "Clear sender information", isCorrect: false },
        { text: "Proper grammar", isCorrect: false }
      ],
      explanation: "Urgent or threatening language is a common tactic used in phishing emails to create pressure."
    },
    {
      question: "What should you do if you receive a suspicious email?",
      options: [
        { text: "Click all links to verify", isCorrect: false },
        { text: "Report it to your security team", isCorrect: true },
        { text: "Forward it to colleagues", isCorrect: false },
        { text: "Reply to the sender", isCorrect: false }
      ],
      explanation: "Suspicious emails should be reported to the security team for investigation."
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
          <Quiz questions={quizQuestions} moduleId="phishing" />
        </div>
      </Accordion>
    </div>
  );
};

export default PhishingModule; 