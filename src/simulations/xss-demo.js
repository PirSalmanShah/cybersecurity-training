import React, { useState } from 'react';

const XSSDemo = () => {
  const [userInput, setUserInput] = useState('');
  const [secureInput, setSecureInput] = useState('');
  const [showVulnerable, setShowVulnerable] = useState(true);
  const [showSecure, setShowSecure] = useState(true);

  // Function to sanitize input (basic example)
  const sanitizeInput = (input) => {
    return input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  // Example malicious scripts
  const exampleScripts = [
    '<script>alert("XSS Attack!")</script>',
    '<img src="x" onerror="alert(\'XSS Attack!\')">',
    '<a href="javascript:alert(\'XSS Attack!\')">Click me</a>',
    '<div onmouseover="alert(\'XSS Attack!\')">Hover over me</div>'
  ];

  return (
    <div className="xss-demo">
      <div className="demo-section">
        <h4>Try these example XSS payloads:</h4>
        <div className="example-scripts">
          {exampleScripts.map((script, index) => (
            <button
              key={index}
              onClick={() => setUserInput(script)}
              className="example-button"
            >
              Example {index + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="demo-container">
        <div className="vulnerable-section">
          <h4>Vulnerable Implementation</h4>
          <div className="input-group">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Enter text or XSS payload"
            />
            <button onClick={() => setShowVulnerable(!showVulnerable)}>
              {showVulnerable ? 'Hide' : 'Show'} Result
            </button>
          </div>
          {showVulnerable && (
            <div className="result-box vulnerable">
              <h5>Output (Vulnerable):</h5>
              <div dangerouslySetInnerHTML={{ __html: userInput }} />
            </div>
          )}
          <div className="explanation">
            <p>
              <strong>Why it's vulnerable:</strong> The input is rendered directly into the DOM without sanitization,
              allowing malicious scripts to execute.
            </p>
          </div>
        </div>

        <div className="secure-section">
          <h4>Secure Implementation</h4>
          <div className="input-group">
            <input
              type="text"
              value={secureInput}
              onChange={(e) => setSecureInput(e.target.value)}
              placeholder="Enter text or XSS payload"
            />
            <button onClick={() => setShowSecure(!showSecure)}>
              {showSecure ? 'Hide' : 'Show'} Result
            </button>
          </div>
          {showSecure && (
            <div className="result-box secure">
              <h5>Output (Secure):</h5>
              <div>{secureInput}</div>
            </div>
          )}
          <div className="explanation">
            <p>
              <strong>Why it's secure:</strong> The input is treated as plain text and not interpreted as HTML,
              preventing script execution.
            </p>
          </div>
        </div>
      </div>

      <div className="learning-points">
        <h4>Key Learning Points:</h4>
        <ul>
          <li>Never trust user input - always sanitize or escape it</li>
          <li>Use proper output encoding based on context (HTML, JavaScript, URL, etc.)</li>
          <li>Consider using security libraries for input sanitization</li>
          <li>Implement Content Security Policy (CSP) headers</li>
        </ul>
      </div>

      <style jsx>{`
        .xss-demo {
          padding: 20px;
          background: #f5f5f5;
          border-radius: 8px;
          margin: 20px 0;
        }

        .demo-section {
          margin-bottom: 20px;
        }

        .example-scripts {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin: 10px 0;
        }

        .example-button {
          padding: 8px 16px;
          background: #e0e0e0;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        .example-button:hover {
          background: #d0d0d0;
        }

        .demo-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin: 20px 0;
        }

        .input-group {
          display: flex;
          gap: 10px;
          margin-bottom: 10px;
        }

        .input-group input {
          flex: 1;
          padding: 8px;
          border: 1px solid #ccc;
          border-radius: 4px;
        }

        .input-group button {
          padding: 8px 16px;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        .result-box {
          padding: 15px;
          border-radius: 4px;
          min-height: 100px;
          margin: 10px 0;
        }

        .vulnerable {
          background: #fff3f3;
          border: 1px solid #ffcdd2;
        }

        .secure {
          background: #f1f8e9;
          border: 1px solid #c5e1a5;
        }

        .explanation {
          font-size: 0.9em;
          color: #666;
        }

        .learning-points {
          margin-top: 20px;
          padding: 15px;
          background: #e3f2fd;
          border-radius: 4px;
        }

        .learning-points ul {
          margin: 10px 0;
          padding-left: 20px;
        }

        .learning-points li {
          margin: 5px 0;
        }

        @media (max-width: 768px) {
          .demo-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default XSSDemo; 