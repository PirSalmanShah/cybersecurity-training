export const phishingContent = {
  title: "Phishing Awareness",
  description: "Learn to identify and avoid phishing attempts",
  content: `
    <h2>What is Phishing?</h2>
    <p>Phishing is a type of social engineering attack where attackers impersonate legitimate organizations to steal sensitive information such as login credentials, credit card numbers, or personal data.</p>
    
    <h3>Common Phishing Indicators:</h3>
    <ul>
      <li>Urgent or threatening language</li>
      <li>Requests for sensitive information</li>
      <li>Mismatched sender email addresses</li>
      <li>Poor grammar and spelling mistakes</li>
      <li>Suspicious links or attachments</li>
    </ul>

    <h3>How to Protect Yourself:</h3>
    <ul>
      <li>Never click on suspicious links</li>
      <li>Verify sender email addresses</li>
      <li>Don't share sensitive information via email</li>
      <li>Use multi-factor authentication</li>
      <li>Report suspicious emails to your IT department</li>
    </ul>
  `,
  quiz: [
    {
      question: "Which of these is a common sign of a phishing email?",
      options: [
        { text: "Urgent request for personal information", isCorrect: true },
        { text: "Clear company branding", isCorrect: false },
        { text: "Professional grammar and spelling", isCorrect: false },
        { text: "Verified sender email address", isCorrect: false }
      ],
      explanation: "Phishing emails often create a sense of urgency to pressure victims into acting quickly without thinking."
    },
    {
      question: "What should you do if you receive a suspicious email?",
      options: [
        { text: "Click the link to verify if it's legitimate", isCorrect: false },
        { text: "Reply with your personal information", isCorrect: false },
        { text: "Report it to your IT department", isCorrect: true },
        { text: "Forward it to your colleagues", isCorrect: false }
      ],
      explanation: "Always report suspicious emails to your IT department. They can investigate and take appropriate action."
    }
  ]
};

export default phishingContent; 