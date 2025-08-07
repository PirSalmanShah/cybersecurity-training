import React, { useState, useRef } from 'react';

const XSSDemo = () => {
  const [showSimulation, setShowSimulation] = useState(false);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [showSecure, setShowSecure] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showRequest, setShowRequest] = useState(false);
  const [scriptExecuted, setScriptExecuted] = useState(false);
  const outputFrameRef = useRef(null);

  const handleStartSimulation = () => {
    setShowSimulation(true);
    setInput('');
    setOutput('');
    setShowSecure(false);
    setShowExplanation(false);
    setShowRequest(false);
    setScriptExecuted(false);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    setShowExplanation(false);
    setScriptExecuted(false);
  };

  const handleSubmit = () => {
    if (!input.trim()) {
      alert('Please enter some input first!');
      return;
    }
    setShowRequest(true);
    setScriptExecuted(false);
    if (showSecure) {
      // Secure version: Sanitize input
      const sanitizedInput = input
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
      setOutput(sanitizedInput);
      setTimeout(() => {
        setShowExplanation(true);
      }, 800);
    } else {
      // Vulnerable version: Direct output
      setOutput(input);
      // Update iframe content for vulnerable mode
      if (outputFrameRef.current) {
        const iframe = outputFrameRef.current;
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        iframeDoc.open();
        // Add a hook to detect script execution
        iframeDoc.write(`
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
              </style>
              <script>
                window.parent.postMessage('xss-script-executed', '*');
              </script>
            </head>
            <body>
              ${input}
            </body>
          </html>
        `);
        iframeDoc.close();
      }
      // Listen for script execution
      window.addEventListener('message', (event) => {
        if (event.data === 'xss-script-executed') {
          setScriptExecuted(true);
        }
      }, { once: true });
      setTimeout(() => {
        setShowExplanation(true);
      }, 800);
    }
  };

  const handleRetry = () => {
    setShowSimulation(false);
  };

  const examplePayloads = [
    '<script>alert("XSS Attack!")</script>',
    '<img src="x" onerror="alert(\'XSS Attack!\')">',
    '<a href="javascript:alert(\'XSS Attack!\')">Click me</a>',
    '<div onmouseover="alert(\'XSS Attack!\')">Hover over me</div>',
    '<svg/onload=alert("XSS Attack!")>',
    '<body onload=alert("XSS Attack!")>'
  ];

  if (!showSimulation) {
    return (
      <div className="simulation-page">
        <h2>XSS Simulator</h2>
        <p>Test your ability to identify and prevent XSS attacks.</p>
        <div className="simulation-buttons">
          <button className="simulation-button" onClick={handleStartSimulation}>
            Start XSS Simulation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="simulation-page">
      <h2>XSS Attack Simulation</h2>
      <div className="simulation-controls">
        <button 
          className={`simulation-button ${!showSecure ? 'active' : ''}`}
          onClick={() => { setShowSecure(false); setShowExplanation(false); setScriptExecuted(false); }}
        >
          Vulnerable Version
        </button>
        <button 
          className={`simulation-button ${showSecure ? 'active' : ''}`}
          onClick={() => { setShowSecure(true); setShowExplanation(false); setScriptExecuted(false); }}
        >
          Secure Version
        </button>
      </div>

      <div className="simulation-container">
        <div className="input-section">
          <h3>Input</h3>
          <textarea
            value={input}
            onChange={handleInputChange}
            placeholder="Try XSS payloads like: <script>alert('XSS')</script>"
            rows="4"
          />
          <button 
            className="simulation-button" 
            onClick={handleSubmit}
            disabled={!input.trim()}
          >
            Submit
          </button>
        </div>

        <div className="output-section">
          <h3>Output</h3>
          <div style={{marginBottom: '0.7rem'}}>
            <button className="theme-toggle" onClick={() => setShowRequest((v) => !v)}>
              {showRequest ? 'Hide Request Details' : 'Show Request Details'}
            </button>
          </div>
          {showRequest && (
            <div className={`xss-request-visual ${showSecure ? 'secure' : 'vulnerable'}`}> 
              <div><b>Input sent to server:</b></div>
              <pre className="xss-input-box">{input}</pre>
              <div><b>Server Response:</b></div>
              <pre className="xss-output-box">{showSecure ? output : input}</pre>
              <div><b>Rendered Output:</b></div>
              <div className="xss-rendered-box" style={{borderColor: showSecure ? '#4caf50' : '#d7263d'}}>
                {showSecure ? (
                  <span dangerouslySetInnerHTML={{ __html: output }} />
                ) : (
                  <span style={{color: scriptExecuted ? '#d7263d' : undefined}}>
                    {scriptExecuted ? '⚠️ Script Executed!' : 'Rendered (potentially unsafe)'}
                  </span>
                )}
              </div>
              <div className="xss-token-status" style={{color: showSecure ? '#4caf50' : '#d7263d'}}>
                {showSecure ? 'Sanitization Active ✅' : 'No Protection ❌'}
              </div>
            </div>
          )}
          {showSecure ? (
            <div 
              className="output-display"
              dangerouslySetInnerHTML={{ __html: output }}
            />
          ) : (
            <iframe
              ref={outputFrameRef}
              className="output-frame"
              title="XSS Output"
            />
          )}
          {showExplanation && (
            <div className="explanation-box">
              <h4>What's happening?</h4>
              {showSecure ? (
                <p>In the secure version, your input is sanitized to prevent XSS attacks. Special characters are converted to their HTML entities.</p>
              ) : (
                <p>In the vulnerable version, your input is rendered directly, which allows malicious scripts to execute. This is dangerous! {scriptExecuted && <b style={{color:'#d7263d'}}>A script was executed!</b>}</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="simulation-info">
        <h3>Try these XSS payloads:</h3>
        <div className="payload-list">
          {examplePayloads.map((payload, index) => (
            <div key={index} className="payload-item">
              <code>{payload}</code>
              <button 
                className="try-payload-button"
                onClick={() => {
                  setInput(payload);
                  setShowExplanation(false);
                  setScriptExecuted(false);
                }}
              >
                Try This
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="simulation-buttons">
        <button className="simulation-button" onClick={handleRetry}>
          Try Again
        </button>
      </div>
    </div>
  );
};

export default XSSDemo;