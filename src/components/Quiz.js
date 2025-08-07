import React from 'react';
import { useProgress } from '../context/ProgressContext';

const Quiz = ({ questions, moduleId }) => {
  const [current, setCurrent] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [answered, setAnswered] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [showResults, setShowResults] = React.useState(false);
  const { updateProgress } = useProgress();

  const handleAnswer = (isCorrect, idx) => {
    if (answered) return;
    setSelected(idx);
    if (isCorrect) setScore(score + 1);
    setAnswered(true);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setAnswered(false);
      setSelected(null);
    } else {
      setShowResults(true);
      // Calculate and update progress
      const progressPercentage = Math.round((score / questions.length) * 100);
      updateProgress(moduleId, progressPercentage);
    }
  };

  if (showResults) {
    return (
      <div className="quiz-results">
        <h3>Quiz Complete!</h3>
        <p>Your score: {score} out of {questions.length}</p>
        <button className="retry-button" onClick={() => {
          setCurrent(0);
          setScore(0);
          setAnswered(false);
          setShowResults(false);
          setSelected(null);
        }}>
          Retry Quiz
        </button>
      </div>
    );
  }

  const progressPercent = ((current + (answered ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="quiz">
      <div className="quiz-progress-bar">
        <div className="quiz-progress" style={{ width: `${progressPercent}%` }} />
      </div>
      <div className="quiz-step-indicator">
        {questions.map((_, idx) => (
          <div key={idx} className={`quiz-step${idx === current ? ' active' : ''}`}></div>
        ))}
      </div>
      <div className="question">
        <h3>{questions[current].question}</h3>
      </div>
      <div className="options">
        {questions[current].options.map((option, i) => {
          let optionClass = '';
          if (answered) {
            if (option.isCorrect) optionClass = 'option correct';
            else if (selected === i) optionClass = 'option incorrect';
            else optionClass = 'option';
          } else {
            optionClass = selected === i ? 'option selected' : 'option';
          }
          return (
            <button
              key={i}
              onClick={() => handleAnswer(option.isCorrect, i)}
              disabled={answered}
              className={optionClass}
            >
              {answered && option.isCorrect && <span className="quiz-icon">✔️</span>}
              {answered && selected === i && !option.isCorrect && <span className="quiz-icon">❌</span>}
              {option.text}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="feedback">
          <span className="quiz-icon">{questions[current].options[selected]?.isCorrect ? '✔️' : '❌'}</span>
          <p>{questions[current].explanation}</p>
          <button className="next-button" onClick={handleNext}>
            {current < questions.length - 1 ? 'Next Question' : 'See Results'}
          </button>
        </div>
      )}
      <div className="quiz-progress-label">
        Question {current + 1} of {questions.length}
      </div>
    </div>
  );
};

export default Quiz; 