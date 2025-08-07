import React from 'react';

const Simulation = ({ type }) => {
  const [showReported, setShowReported] = React.useState(false);
  const [showFeedback, setShowFeedback] = React.useState(false);

  const handleReport = () => {
    setShowReported(true);
    setShowFeedback(true);
  };

  const handleClick = () => {
    setShowFeedback(true);
  };

  const renderPhishingSim = () => (
    <div className="simulation phishing">
      <h3>📧 Phishing Email Simulation</h3>
      <div className="email-sim">
        <div className="email-header">
          <p><strong>From:</strong> security@banking-service.com</p>
          <p><strong>Subject:</strong> Urgent Account Verification Required!</p>
        </div>
        <div className="email-body">
          <p>Dear Valued Customer,</p>
          <p>We have detected unusual activity on your account. To prevent unauthorized access, please verify your account details immediately.</p>
          <p>Click <a href="#!" onClick={handleClick}>here</a> to verify your account.</p>
          <p>If you do not verify within 24 hours, your account will be suspended.</p>
          <p>Best regards,<br/>Security Team</p>
        </div>
      </div>
      
      <div className="simulation-controls">
        <button onClick={handleReport} className="report-button">
          Report as Phishing
        </button>
      </div>

      {showFeedback && (
        <div className="feedback">
          {showReported ? (
            <div className="correct-feedback">
              <h4>✅ Correct! This is a phishing attempt</h4>
              <p>This email contains several red flags:</p>
              <ul>
                <li>Urgent language and threats</li>
                <li>Suspicious link</li>
                <li>Generic greeting</li>
                <li>Request for sensitive information</li>
              </ul>
            </div>
          ) : (
            <div className="incorrect-feedback">
              <h4>⚠️ Warning! This is a phishing attempt</h4>
              <p>You should have reported this email. It contains several suspicious elements that indicate it's a phishing attempt.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="simulation-container">
      {type === 'phishing' && renderPhishingSim()}
    </div>
  );
};

export default Simulation; 