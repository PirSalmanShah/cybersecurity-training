import React, { useState, useRef } from 'react';

const generateToken = () => Math.random().toString(36).substring(2, 12);

const CSRFDemo = () => {
  const [email, setEmail] = useState('user@example.com');
  const [csrfProtection, setCsrfProtection] = useState(true);
  const [csrfToken, setCsrfToken] = useState(generateToken());
  const [feedback, setFeedback] = useState('');
  const [showRequest, setShowRequest] = useState(false);
  const [requestDetails, setRequestDetails] = useState(null);
  const [step, setStep] = useState(null); // 'bank' or 'attack'
  const [paused, setPaused] = useState(false);
  const timeoutRef = useRef(null);

  // Helper to visualize the request
  const buildRequest = (source, newEmail, token) => ({
    source,
    url: '/change-email',
    method: 'POST',
    body: {
      email: newEmail,
      ...(token !== undefined ? { csrf_token: token } : {})
    }
  });

  // Helper to handle visualization delay
  const handleVisualization = (callback) => {
    setShowRequest(true);
    if (!paused) {
      timeoutRef.current = setTimeout(() => {
        setShowRequest(false);
        callback();
      }, 1200);
    }
  };

  // Simulate a real form submission (with or without CSRF token)
  const handleBankForm = (e) => {
    e.preventDefault();
    const form = e.target;
    const newEmail = form.email.value;
    const token = form.csrf_token ? form.csrf_token.value : undefined;
    setRequestDetails(buildRequest('Bank Form', newEmail, csrfProtection ? token : undefined));
    setStep('bank');
    handleVisualization(() => {
      if (csrfProtection && token !== csrfToken) {
        setFeedback('CSRF protection: Invalid or missing token. Email NOT changed.');
        return;
      }
      setEmail(newEmail);
      setFeedback('Email changed successfully!');
      setCsrfToken(generateToken()); // rotate token
    });
  };

  // Simulate a CSRF attack (malicious form submission)
  const handleMaliciousSubmit = () => {
    setRequestDetails(buildRequest('Malicious Site', 'attacker@evil.com', undefined));
    setStep('attack');
    handleVisualization(() => {
      if (csrfProtection) {
        setFeedback('CSRF protection: Attack failed (token missing).');
      } else {
        setEmail('attacker@evil.com');
        setFeedback('CSRF attack succeeded! Email changed to attacker@evil.com');
      }
    });
  };

  // Pause/Resume logic
  const handlePauseResume = () => {
    if (paused) {
      setPaused(false);
      // Resume auto-hide if a request is being shown
      if (showRequest) {
        timeoutRef.current = setTimeout(() => {
          setShowRequest(false);
        }, 1200);
      }
    } else {
      setPaused(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  };

  // Clean up timeout on unmount
  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="csrf-demo-container">
      <h1>CSRF Attack Simulation</h1>
      <div className="csrf-toggle-row">
        <label>
          <input
            type="checkbox"
            checked={csrfProtection}
            onChange={() => setCsrfProtection((v) => !v)}
          />
          Enable CSRF Protection
        </label>
      </div>
      <div className="csrf-panels">
        <div className="csrf-panel bank-panel">
          <h2>Fake Bank Account</h2>
          <p><b>Email:</b> <span className="csrf-email">{email}</span></p>
          <form onSubmit={handleBankForm} className="csrf-form">
            <label>
              Change Email:
              <input name="email" type="email" defaultValue={email} required />
            </label>
            {csrfProtection && (
              <input type="hidden" name="csrf_token" value={csrfToken} />
            )}
            <button type="submit">Change Email</button>
          </form>
        </div>
        <div className="csrf-panel malicious-panel">
          <h2>Malicious Site</h2>
          <p>This site tries to change your bank email to <b>attacker@evil.com</b> without your consent.</p>
          <button onClick={handleMaliciousSubmit} className="malicious-btn">Launch CSRF Attack</button>
        </div>
      </div>
      <div style={{textAlign:'center', marginBottom:'1rem'}}>
        <button className="theme-toggle" onClick={() => setShowRequest((v) => !v)}>
          {showRequest ? 'Hide Request Details' : 'Show Request Details'}
        </button>
        {showRequest && (
          <button className="theme-toggle" style={{marginLeft:'1rem'}} onClick={handlePauseResume}>
            {paused ? 'Resume' : 'Pause'}
          </button>
        )}
      </div>
      {showRequest && requestDetails && (
        <div className="csrf-request-visual">
          <div className={`request-box ${step === 'attack' ? 'attack' : 'safe'}`}>
            <div><b>Source:</b> {requestDetails.source}</div>
            <div><b>URL:</b> <span className="req-url">{requestDetails.url}</span></div>
            <div><b>Method:</b> {requestDetails.method}</div>
            <div><b>Body:</b>
              <pre style={{margin:0}}>{JSON.stringify(requestDetails.body, null, 2)}</pre>
            </div>
            {csrfProtection && (
              <div className="req-token-status" style={{color: requestDetails.body.csrf_token ? '#4caf50' : '#d7263d'}}>
                {requestDetails.body.csrf_token ? 'CSRF Token Present ✅' : 'CSRF Token Missing ❌'}
              </div>
            )}
          </div>
        </div>
      )}
      {feedback && <div className={`csrf-feedback ${feedback.includes('succeed') ? 'fail' : 'safe'}`}>{feedback}</div>}
      <div className="csrf-explanation">
        <h3>How does this work?</h3>
        <ul>
          <li>With <b>CSRF protection ON</b>, the bank requires a valid CSRF token for changes. The attack fails.</li>
          <li>With <b>CSRF protection OFF</b>, the bank does not check for a token. The attack succeeds.</li>
        </ul>
        <p style={{marginTop:'1rem'}}><b>Request visualization</b> shows what data is sent to the server and whether a CSRF token is present. Use the Pause/Resume button to control the visualization.</p>
      </div>
    </div>
  );
};

export default CSRFDemo; 