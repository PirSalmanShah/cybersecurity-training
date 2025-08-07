import React, { useState } from 'react';

const examplePayloads = [
  { label: "' OR '1'='1", value: "' OR '1'='1" },
  { label: "admin' --", value: "admin' --" },
  { label: "' OR 1=1 --", value: "' OR 1=1 --" },
  { label: "' OR 'a'='a", value: "' OR 'a'='a" },
];

const highlightInput = (query, username, password) => {
  // Highlight username and password in the query
  let highlighted = query.replace(
    username,
    `<span class='sqli-highlight'>${username}</span>`
  );
  highlighted = highlighted.replace(
    password,
    `<span class='sqli-highlight'>${password}</span>`
  );
  return highlighted;
};

const SQLIDemo = () => {
  const [isSecure, setIsSecure] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [query, setQuery] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showQuery, setShowQuery] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [explanation, setExplanation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowQuery(true);
    setShowDetails(true);
    let constructedQuery = '';
    let loginSuccess = false;
    let explain = '';
    if (isSecure) {
      constructedQuery =
        'SELECT * FROM users WHERE username = ? AND password = ?';
      loginSuccess = username === 'admin' && password === 'password123';
      explain = loginSuccess
        ? 'Only the correct credentials work because the query uses parameterized placeholders (?). SQL injection is not possible.'
        : 'Injection attempts are blocked because user input is not directly inserted into the query.';
    } else {
      constructedQuery =
        `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
      if (
        /('|\s)or(\s|'|")1=1/i.test(username + password) ||
        /('|\s)or(\s|'|")'1'='1/i.test(username + password) ||
        /--/.test(username + password) ||
        (username === 'admin' && password === 'password123')
      ) {
        loginSuccess = true;
        explain = 'SQL injection succeeded! The input broke out of the intended query logic, allowing unauthorized access.';
      } else {
        explain = 'Login failed. The input did not match any user, or the injection was not successful.';
      }
    }
    setQuery(constructedQuery);
    setFeedback(
      loginSuccess
        ? isSecure
          ? 'Login successful! (Secure: Only correct credentials work.)'
          : 'Login successful! (Vulnerable: SQL Injection worked!)'
        : 'Login failed. (Invalid credentials or injection blocked.)'
    );
    setExplanation(explain);
  };

  const handlePayload = (payload) => {
    setUsername(payload);
    setPassword('');
    setShowQuery(false);
    setFeedback('');
    setShowDetails(false);
    setExplanation('');
  };

  const handleReset = () => {
    setUsername('');
    setPassword('');
    setQuery('');
    setFeedback('');
    setShowQuery(false);
    setShowDetails(false);
    setExplanation('');
  };

  return (
    <div className="sqlidemo-container">
      <h1>SQL Injection Demo</h1>
      <div className="simulation-controls">
        <button
          className={`simulation-button ${!isSecure ? 'active' : ''}`}
          onClick={() => { setIsSecure(false); handleReset(); }}
        >
          Vulnerable Version
        </button>
        <button
          className={`simulation-button ${isSecure ? 'active' : ''}`}
          onClick={() => { setIsSecure(true); handleReset(); }}
        >
          Secure Version
        </button>
      </div>
      <form className="sqlidemo-form" onSubmit={handleSubmit} autoComplete="off">
        <label>
          Username:
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            autoComplete="off"
            required
          />
        </label>
        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="off"
            required
          />
        </label>
        <button className="simulation-button" type="submit">
          Login
        </button>
      </form>
      <div className="sqlidemo-payloads">
        <h3>Try these SQLi payloads:</h3>
        <div className="payload-list">
          {examplePayloads.map((payload, idx) => (
            <div key={idx} className="payload-item">
              <code>{payload.label}</code>
              <button
                className="try-payload-button"
                onClick={() => handlePayload(payload.value)}
              >
                Try This
              </button>
            </div>
          ))}
        </div>
      </div>
      {showQuery && (
        <div className="sqlidemo-query-visual">
          {!showDetails && (
            <button className="query-toggle-btn" style={{marginBottom:'0.7rem'}} onClick={() => setShowDetails(true)}>
              Show Query Details
            </button>
          )}
          {showDetails && (
            <div className={`sqlidemo-query-box ${isSecure ? 'secure' : 'vulnerable'}`}> 
              {isSecure && (
                <div className="sqlidemo-secure-visual" style={{display:'flex', alignItems:'center', marginBottom:'0.7rem'}}>
                  <span className="sqlidemo-shield" title="Parameterized Query: User input is kept separate from query logic">🛡️</span>
                  <span style={{color:'#4caf50', fontWeight:600, marginLeft:'0.5rem'}}>Protected by Parameterization</span>
                </div>
              )}
              <div style={{display:'flex', justifyContent:'flex-end'}}>
                <button className="query-toggle-btn" onClick={() => setShowDetails(false)}>
                  Hide Query Details
                </button>
              </div>
              <div><b>Constructed SQL Query:</b></div>
              <pre dangerouslySetInnerHTML={{__html: isSecure ? query : highlightInput(query, username, password)}} />
              {isSecure && (
                <>
                  <div className="sqlidemo-barrier">
                    <span className="sqlidemo-barrier-label">User input is passed as parameters <b>separate</b> from the query logic</span>
                  </div>
                  <div className="sqlidemo-params-array">
                    <span className="sqlidemo-params-label">Parameters:</span>
                    <pre className="sqlidemo-params">{JSON.stringify([username, password], null, 2)}</pre>
                  </div>
                </>
              )}
              <div className="sqlidemo-query-status" style={{color: isSecure ? '#4caf50' : '#d7263d'}}>
                {isSecure ? 'Parameterized Query (Safe) ✅' : 'Direct Interpolation (Vulnerable) ❌'}
              </div>
              {isSecure && (
                <div className="sqlidemo-step-explanation">
                  <ol>
                    <li>The query uses <b>?</b> placeholders instead of inserting user input directly.</li>
                    <li>User input is sent to the database <b>separately</b> as parameters.</li>
                    <li>The database treats input as <b>data</b>, not code—so SQL injection fails.</li>
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
      )}
      {feedback && (
        <div className={`sqlidemo-feedback ${feedback.includes('successful') ? (isSecure ? 'safe' : 'fail') : ''}`}>
          {feedback}
          {explanation && <div className="sqlidemo-explanation">{explanation}</div>}
        </div>
      )}
    </div>
  );
};

export default SQLIDemo; 