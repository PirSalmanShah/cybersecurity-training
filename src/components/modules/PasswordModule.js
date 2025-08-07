import React, { useState } from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const PasswordModule = () => {
  const [password, setPassword] = useState('');

  const content = {
    title: "Password Security",
    sections: [
      {
        title: "Understanding Password Security",
        content: `
          Passwords are your first line of defense against unauthorized access to your accounts and personal information.
          A strong password can mean the difference between keeping your data safe and falling victim to a security breach.
          
          Key Concepts:
          - Password strength
          - Password management
          - Multi-factor authentication
          - Password policies
        `
      },
      {
        title: "Creating Strong Passwords",
        content: `
          Characteristics of a strong password:
          
          1. Length
          - Minimum 12 characters
          - Longer is better
          - Consider using passphrases
          
          2. Complexity
          - Uppercase letters (A-Z)
          - Lowercase letters (a-z)
          - Numbers (0-9)
          - Special characters (!@#$%^&*)
          
          3. Uniqueness
          - Different password for each account
          - No reuse of passwords
          - No personal information
          
          4. Examples of Strong Passwords:
          - "CorrectHorseBatteryStaple!"
          - "P@ssw0rd2023!Secure"
          - "MyF@voriteC0l0rIsBlue!"
        `
      },
      {
        title: "Password Management",
        content: `
          Best practices for managing passwords:
          
          1. Password Managers
          - Store passwords securely
          - Generate strong passwords
          - Auto-fill login forms
          - Sync across devices
          
          2. Two-Factor Authentication (2FA)
          - Adds extra security layer
          - Multiple verification methods
          - Protects against password theft
          
          3. Regular Updates
          - Change passwords periodically
          - Update after security breaches
          - Review account security
          
          4. Security Questions
          - Use unique answers
          - Don't use real information
          - Consider them as additional passwords
        `
      },
      {
        title: "Common Password Mistakes",
        content: `
          Avoid these common password mistakes:
          
          1. Weak Passwords
          - "password123"
          - "12345678"
          - "qwerty"
          - "admin"
          
          2. Personal Information
          - Birth dates
          - Pet names
          - Family names
          - Addresses
          
          3. Password Reuse
          - Using same password everywhere
          - Slight variations of same password
          - Reusing old passwords
          
          4. Poor Storage
          - Writing down passwords
          - Storing in plain text
          - Sharing passwords
          - Using browser storage
        `
      }
    ]
  };

  const quizQuestions = [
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
    },
    {
      question: "Why is two-factor authentication important?",
      options: [
        { text: "It makes passwords longer", isCorrect: false },
        { text: "It adds an extra layer of security beyond passwords", isCorrect: true },
        { text: "It replaces the need for strong passwords", isCorrect: false },
        { text: "It makes logging in faster", isCorrect: false }
      ],
      explanation: "Two-factor authentication adds an additional verification step, making it much harder for attackers to gain access to your accounts."
    }
  ];

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const getPasswordStrength = (pwd) => {
    let score = 0;
    if (!pwd) return score;
    if (pwd.length >= 12) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    return score;
  };

  const strength = getPasswordStrength(password);
  const strengthPercent = (strength / 5) * 100;
  const strengthColors = [
    '#d7263d', // 0-1: red
    '#ff9800', // 2: orange
    '#ffeb3b', // 3: yellow
    '#4caf50', // 4: green
    '#2196f3'  // 5: blue
  ];
  const barColor = strengthColors[strength];
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong', 'Excellent'];

  return (
    <div className="module-content">
      <h1>{content.title}</h1>
      
      {content.sections.map((section, index) => (
        <Accordion key={index} title={section.title}>
          <div className="content-block">
            {section.content.split('\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </Accordion>
      ))}

      <Accordion title="Interactive Learning">
        <div className="password-checker">
          <h3>Password Strength Checker</h3>
          <div className="checker-container">
            <input 
              type="password" 
              placeholder="Enter a password to check its strength"
              value={password}
              onChange={handlePasswordChange}
            />
            <div className="strength-meter">
              <div 
                className="strength-bar"
                style={{ width: `${strengthPercent}%`, background: barColor }}
              ></div>
            </div>
            {password && (
              <div style={{ marginTop: '0.5rem', color: barColor, fontWeight: 600 }}>
                {strengthLabels[strength]}
              </div>
            )}
          </div>
        </div>
        
        <div className="quiz-container">
          <h3>Knowledge Check</h3>
          <Quiz questions={quizQuestions} />
        </div>
      </Accordion>
    </div>
  );
};

export default PasswordModule; 