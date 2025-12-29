import { useState } from 'react';
import Question from './Question';
import '../styles/Quiz.css';

const Quiz = ({ questions, onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [isQuizComplete, setIsQuizComplete] = useState(false);

  const handleOptionSelect = (optionIndex) => {
    setSelectedOptions({
      ...selectedOptions,
      [currentQuestionIndex]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Quiz complete
      setIsQuizComplete(true);
      onQuizComplete(selectedOptions);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const isAnswered = selectedOptions[currentQuestionIndex] !== undefined;
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="progress-info">
          <span className="question-number">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <Question
        question={currentQuestion}
        selectedOption={selectedOptions[currentQuestionIndex]}
        onOptionSelect={handleOptionSelect}
        isAnswered={isAnswered}
        showResult={false}
        onTimeUp={handleNext}
        isLastQuestion={currentQuestionIndex === questions.length - 1}
      />

      <div className="navigation-buttons">
        <button
          className="nav-button prev-button"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          ← Previous
        </button>
        <button
          className="nav-button next-button"
          onClick={handleNext}
          disabled={!isAnswered && currentQuestionIndex < questions.length - 1}
        >
          {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next →'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;

