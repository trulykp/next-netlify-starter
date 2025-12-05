import { useState, useEffect } from 'react';
import { getQuizQuestions } from '../data/quizData';

export default function Quiz({ onComplete, onRestart }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [topicScores, setTopicScores] = useState({});

  useEffect(() => {
    setQuestions(getQuizQuestions(5));
  }, []);

  const currentQuestion = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex) / questions.length) * 100 : 0;

  const handleAnswer = (answerIndex) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const isCorrect = answerIndex === currentQuestion.correct;

    if (isCorrect) {
      setScore(prev => prev + 1);
      setTopicScores(prev => ({
        ...prev,
        [currentQuestion.topicId]: (prev[currentQuestion.topicId] || 0) + 1
      }));
    }

    // Move to next question after delay
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setIsFinished(true);
        if (onComplete) {
          onComplete(score + (isCorrect ? 1 : 0), questions.length, topicScores);
        }
      }
    }, 1500);
  };

  const handleRestart = () => {
    setQuestions(getQuizQuestions(5));
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsFinished(false);
    setTopicScores({});
    if (onRestart) onRestart();
  };

  if (questions.length === 0) {
    return (
      <div className="quiz-card">
        <p>Loading questions...</p>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="results-card animate-in">
        <h2 className="title">Quiz Complete!</h2>
        <div className="score-display">{score}/{questions.length}</div>
        <p className="score-label">
          {score === questions.length
            ? "Perfect score! You're a trivia master!"
            : score >= questions.length * 0.6
              ? "Great job! You know your stuff!"
              : "Keep learning and try again!"}
        </p>
        <div className="score-breakdown">
          {Object.entries(topicScores).map(([topicId, topicScore]) => (
            <span key={topicId} className="breakdown-item">
              {topicId.toUpperCase()}: {topicScore}
            </span>
          ))}
        </div>
        <button className="btn btn-large" onClick={handleRestart}>
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-card animate-in" key={currentIndex}>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="question-number">Question {currentIndex + 1} of {questions.length}</p>
      <span className={`question-topic ${currentQuestion.topicClass}`}>
        {currentQuestion.topic}
      </span>

      <h2 className="question-text">{currentQuestion.question}</h2>

      <div className="options-list">
        {currentQuestion.options.map((option, index) => {
          let className = 'option-btn';

          if (showResult) {
            className += ' disabled';
            if (index === currentQuestion.correct) {
              className += ' correct';
            } else if (index === selectedAnswer && index !== currentQuestion.correct) {
              className += ' incorrect';
            }
          }

          return (
            <button
              key={index}
              className={className}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
