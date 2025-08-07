import React from 'react';

const PhishingSimulation = () => {
  const [currentScenario, setCurrentScenario] = React.useState(0);
  const [userResponses, setUserResponses] = React.useState([]);
  const [showFeedback, setShowFeedback] = React.useState(false);

  const scenarios = [
    {
      type: 'email',
      subject: 'Urgent: Your Account Will Be Suspended',
      sender: 'security@banking-service.com',
      content: `Dear Valued Customer,
        
        We have detected unusual activity on your account. To prevent unauthorized access, please verify your account details immediately.
        
        Click here to verify your account: [Suspicious Link]
        
        If you do not verify within 24 hours, your account will be suspended.
        
        Best regards,
        Security Team`,
      isPhishing: true,
      redFlags: [
        'Urgent language',
        'Threat of account suspension',
        'Request for account verification',
        'Suspicious link',
        'Generic greeting'
      ]
    },
    {
      type: 'email',
      subject: 'Your Recent Order #12345',
      sender: 'orders@legitstore.com',
      content: `Hello [Your Name],
        
        Thank you for your recent order #12345. Your package has been shipped and is on its way.
        
        Track your order here: [Legitimate Tracking Link]
        
        If you have any questions, please contact our customer service.
        
        Best regards,
        Customer Service Team`,
      isPhishing: false,
      indicators: [
        'Personalized greeting',
        'Specific order number',
        'No urgent requests',
        'Legitimate tracking link',
        'Professional tone'
      ]
    }
  ];

  const handleResponse = (isReported) => {
    const isCorrect = isReported === scenarios[currentScenario].isPhishing;
    setUserResponses([...userResponses, { scenario: currentScenario, isCorrect }]);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setShowFeedback(false);
    }
  };

  const currentScenarioData = scenarios[currentScenario];

  return (
    <div className="phishing-simulation">
      <h2>Phishing Simulation</h2>
      <div className="scenario">
        <div className="email-preview">
          <div className="email-header">
            <p><strong>From:</strong> {currentScenarioData.sender}</p>
            <p><strong>Subject:</strong> {currentScenarioData.subject}</p>
          </div>
          <div className="email-body">
            {currentScenarioData.content.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        <div className="simulation-controls">
          <button 
            onClick={() => handleResponse(true)}
            className="report-button"
          >
            Report as Phishing
          </button>
          <button 
            onClick={() => handleResponse(false)}
            className="ignore-button"
          >
            Mark as Safe
          </button>
        </div>

        {showFeedback && (
          <div className="feedback">
            <h3>
              {userResponses[currentScenario].isCorrect ? '✅ Correct!' : '❌ Incorrect!'}
            </h3>
            <p>
              {currentScenarioData.isPhishing 
                ? 'This is a phishing attempt. Here are the red flags:'
                : 'This is a legitimate email. Here are the indicators:'}
            </p>
            <ul>
              {(currentScenarioData.isPhishing 
                ? currentScenarioData.redFlags 
                : currentScenarioData.indicators
              ).map((flag, i) => (
                <li key={i}>{flag}</li>
              ))}
            </ul>
            {currentScenario < scenarios.length - 1 && (
              <button onClick={handleNext} className="next-button">
                Next Scenario
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PhishingSimulation; 