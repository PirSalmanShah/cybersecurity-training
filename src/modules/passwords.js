export const passwordContent = {
  title: "Password Security",
  description: "Master the art of creating and managing secure passwords",
  content: `
    <h2>Password Security Best Practices</h2>
    <p>Strong passwords are your first line of defense against unauthorized access to your accounts and personal information.</p>
    
    <h3>Creating Strong Passwords:</h3>
    <ul>
      <li>Use at least 12 characters</li>
      <li>Include uppercase and lowercase letters</li>
      <li>Add numbers and special characters</li>
      <li>Avoid common words and personal information</li>
      <li>Use unique passwords for each account</li>
    </ul>

    <h3>Password Management Tips:</h3>
    <ul>
      <li>Use a password manager</li>
      <li>Enable two-factor authentication</li>
      <li>Regularly update your passwords</li>
      <li>Never share your passwords</li>
      <li>Be cautious of password reset emails</li>
    </ul>
  `,
  quiz: [
    {
      question: "What makes a password strong?",
      options: [
        { text: "Using your pet's name", isCorrect: false },
        { text: "Using at least 12 characters with mixed case, numbers, and symbols", isCorrect: true },
        { text: "Using the same password for all accounts", isCorrect: false },
        { text: "Using your birth date", isCorrect: false }
      ],
      explanation: "Strong passwords should be long, complex, and unique to each account."
    },
    {
      question: "What is the best way to manage multiple passwords?",
      options: [
        { text: "Write them down in a notebook", isCorrect: false },
        { text: "Use a password manager", isCorrect: true },
        { text: "Save them in your email", isCorrect: false },
        { text: "Use the same password everywhere", isCorrect: false }
      ],
      explanation: "Password managers securely store and generate strong passwords for all your accounts."
    }
  ]
};

export default passwordContent; 