import React, { useState } from 'react';
import phishingEmails from './phishing-sim';

const PhishingSim = () => {
  const [currentEmailIndex, setCurrentEmailIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [totalGuesses, setTotalGuesses] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);

  const currentEmail = phishingEmails[currentEmailIndex];

  const handleGuess = (isPhishing) => {
    const correct = isPhishing === currentEmail.isPhishing;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(score + 1);
      setFeedback(isPhishing ? 'Correct! This is a phishing attempt.' : 'Correct! This is a legitimate email.');
    } else {
      setFeedback(isPhishing ? 'Incorrect. This is a legitimate email.' : 'Incorrect. This is a phishing attempt.');
    }
    
    setTotalGuesses(totalGuesses + 1);
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    setFeedback('');
    setIsCorrect(false);
    setCurrentEmailIndex((prevIndex) => (prevIndex + 1) % phishingEmails.length);
  };

  return (
    <div className="simulation-page">
      <h2>Phishing Simulation</h2>
      <p>Test your ability to spot phishing emails. Read the email below and decide if it's legitimate or a phishing attempt.</p>
      
      <div className="email-container">
        <div className="email-header">
          <h3>{currentEmail.subject}</h3>
          <p>From: {currentEmail.sender}</p>
        </div>
        <div className="email-content">
          {currentEmail.content.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>

      {!showExplanation ? (
        <div className="button-container">
          <button onClick={() => handleGuess(true)}>Phishing</button>
          <button onClick={() => handleGuess(false)}>Legitimate</button>
        </div>
      ) : (
        <div className="explanation">
          <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
            <p>{feedback}</p>
          </div>
          <div className="explanation-details">
            <p>{currentEmail.explanation}</p>
          </div>
          <button className="simulation-button" onClick={handleNext}>Next Email</button>
        </div>
      )}

      <div className="progress">
        <p>Email {currentEmailIndex + 1} of {phishingEmails.length}</p>
        <p>Score: {score} / {totalGuesses}</p>
      </div>
    </div>
  );
};

export default PhishingSim; 