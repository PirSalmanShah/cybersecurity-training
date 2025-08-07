import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Routes from './Routes';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <Router>
          <div className="app">
            <Header />
            <main className="main-content">
              <Routes />
            </main>
          </div>
        </Router>
      </ProgressProvider>
    </ThemeProvider>
  );
}

export default App;
