import React, { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState({
    phishing: 0,
    passwords: 0,
    vulnerabilities: 0,
    webSecurity: 0,
    socialEngineering: 0,
    incidentResponse: 0,
    csrf: 0,
    xss: 0,
    cloudSecurity: 0,
    iotSecurity: 0
  });

  useEffect(() => {
    // Load progress from localStorage on initial render
    const savedProgress = localStorage.getItem('trainingProgress');
    if (savedProgress) {
      try {
        const parsedProgress = JSON.parse(savedProgress);
        // Ensure all values are valid numbers
        const validatedProgress = Object.entries(parsedProgress).reduce((acc, [key, value]) => {
          acc[key] = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
          return acc;
        }, {});
        setProgress(validatedProgress);
      } catch (error) {
        console.error('Error loading progress from localStorage:', error);
        // Reset to default if there's an error
        setProgress({
          phishing: 0,
          passwords: 0,
          vulnerabilities: 0,
          webSecurity: 0,
          socialEngineering: 0,
          incidentResponse: 0,
          csrf: 0,
          xss: 0,
          cloudSecurity: 0,
          iotSecurity: 0
        });
      }
    }
  }, []);

  const updateProgress = (moduleId, newProgress) => {
    setProgress(prevProgress => {
      // Ensure newProgress is a valid number between 0 and 100
      const validatedProgress = Number.isFinite(newProgress) 
        ? Math.max(0, Math.min(100, newProgress))
        : 0;

      const updatedProgress = {
        ...prevProgress,
        [moduleId]: validatedProgress
      };
      
      // Save to localStorage
      try {
        localStorage.setItem('trainingProgress', JSON.stringify(updatedProgress));
      } catch (error) {
        console.error('Error saving progress to localStorage:', error);
      }
      return updatedProgress;
    });
  };

  const getOverallProgress = () => {
    const values = Object.values(progress);
    if (values.length === 0) return 0;
    
    // Filter out any invalid values and calculate average
    const validValues = values.filter(value => Number.isFinite(value));
    if (validValues.length === 0) return 0;
    
    const sum = validValues.reduce((acc, value) => acc + value, 0);
    return Math.round(sum / validValues.length);
  };

  return (
    <ProgressContext.Provider value={{ progress, updateProgress, getOverallProgress }}>
      {children}
    </ProgressContext.Provider>
  );
};

export default ProgressContext; 