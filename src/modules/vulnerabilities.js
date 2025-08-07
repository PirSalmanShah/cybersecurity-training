export const vulnerabilitiesContent = {
  title: "Common Vulnerabilities",
  description: "Understand and prevent common security vulnerabilities",
  content: `
    <h2>Common Security Vulnerabilities</h2>
    <p>Understanding common vulnerabilities helps you protect yourself and your organization from potential security threats.</p>
    
    <h3>Common Vulnerabilities:</h3>
    <ul>
      <li>Cross-Site Scripting (XSS)</li>
      <li>SQL Injection</li>
      <li>Cross-Site Request Forgery (CSRF)</li>
      <li>Insecure Direct Object References</li>
      <li>Security Misconfiguration</li>
    </ul>

    <h3>Prevention Methods:</h3>
    <ul>
      <li>Keep software and systems updated</li>
      <li>Use secure coding practices</li>
      <li>Implement proper input validation</li>
      <li>Use security headers</li>
      <li>Regular security audits</li>
    </ul>
  `,
  quiz: [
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
      question: "How can you prevent SQL Injection attacks?",
      options: [
        { text: "By using prepared statements and parameterized queries", isCorrect: true },
        { text: "By writing longer SQL queries", isCorrect: false },
        { text: "By using more complex passwords", isCorrect: false },
        { text: "By disabling database access", isCorrect: false }
      ],
      explanation: "Prepared statements and parameterized queries prevent SQL injection by separating SQL code from user input."
    }
  ]
};

export default vulnerabilitiesContent; 