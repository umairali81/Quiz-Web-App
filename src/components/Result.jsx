import '../styles/Result.css';

const Result = ({ questions, selectedOptions, onRestart }) => {
  const calculateScore = () => {
    let correct = 0;
    let wrong = 0;

    questions.forEach((question, index) => {
      const selected = selectedOptions[index];
      if (selected !== undefined) {
        if (selected === question.correctAnswer) {
          correct++;
        } else {
          wrong++;
        }
      } else {
        wrong++; // Unanswered questions count as wrong
      }
    });

    return { correct, wrong };
  };

  const { correct, wrong } = calculateScore();
  const total = questions.length;
  const percentage = Math.round((correct / total) * 100);

  const getPerformanceMessage = () => {
    if (percentage >= 90) return "Outstanding! 🌟";
    if (percentage >= 70) return "Great Job! 👏";
    if (percentage >= 50) return "Good Effort! 👍";
    if (percentage >= 30) return "Keep Practicing! 💪";
    return "Don't Give Up! Keep Learning! 📚";
  };

  const getScoreColor = () => {
    if (percentage >= 70) return "#4caf50";
    if (percentage >= 50) return "#ff9800";
    return "#f44336";
  };

  return (
    <div className="result-container">
      <div className="result-card">
        <h1 className="result-title">Quiz Results</h1>
        
        <div className="score-circle" style={{ borderColor: getScoreColor() }}>
          <div className="score-percentage" style={{ color: getScoreColor() }}>
            {percentage}%
          </div>
        </div>

        <p className="performance-message">{getPerformanceMessage()}</p>

        <div className="score-details">
          <div className="score-item correct-item">
            <span className="score-label">Correct Answers</span>
            <span className="score-value correct-value">{correct}</span>
          </div>
          <div className="score-item wrong-item">
            <span className="score-label">Wrong Answers</span>
            <span className="score-value wrong-value">{wrong}</span>
          </div>
          <div className="score-item total-item">
            <span className="score-label">Total Questions</span>
            <span className="score-value total-value">{total}</span>
          </div>
        </div>

        <div className="review-section">
          <h3 className="review-title">Question Review</h3>
          <div className="review-list">
            {questions.map((question, index) => {
              const selected = selectedOptions[index];
              const isCorrect = selected === question.correctAnswer;
              
              return (
                <div key={question.id} className={`review-item ${isCorrect ? 'correct' : 'wrong'}`}>
                  <div className="review-question-number">Q{index + 1}</div>
                  <div className="review-content">
                    <p className="review-question">{question.question}</p>
                    <div className="review-answers">
                      <span className="review-label">Your Answer:</span>
                      <span className={`review-answer ${isCorrect ? 'correct' : 'wrong'}`}>
                        {selected !== undefined 
                          ? question.options[selected] 
                          : 'Not Answered'}
                      </span>
                    </div>
                    {!isCorrect && (
                      <div className="review-answers">
                        <span className="review-label">Correct Answer:</span>
                        <span className="review-answer correct">
                          {question.options[question.correctAnswer]}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button className="restart-button" onClick={onRestart}>
          Restart Quiz
        </button>
      </div>
    </div>
  );
};

export default Result;

