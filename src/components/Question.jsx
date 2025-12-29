import { useEffect, useState } from 'react';
import '../styles/Question.css';

const Question = ({ 
  question, 
  selectedOption, 
  onOptionSelect, 
  isAnswered,
  showResult,
  onTimeUp,
  isLastQuestion
}) => {
  const [timeLeft, setTimeLeft] = useState(10);
  const [timerActive, setTimerActive] = useState(true);

  useEffect(() => {
    if (!timerActive || showResult) return;

    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Auto move to next question when time ends
      if (!isAnswered) {
        // Auto-select first option if none selected (counts as wrong)
        if (onOptionSelect) {
          onOptionSelect(0);
        }
        // Auto-advance to next question after a short delay
        if (onTimeUp) {
          setTimeout(() => {
            onTimeUp();
          }, 500);
        }
      }
    }
  }, [timeLeft, timerActive, isAnswered, showResult, onOptionSelect]);

  useEffect(() => {
    // Reset timer when question changes
    setTimeLeft(10);
    setTimerActive(true);
  }, [question.id]);

  const handleOptionClick = (index) => {
    if (!isAnswered && timerActive) {
      onOptionSelect(index);
      setTimerActive(false);
      
      // Play sound effect
      playSound(index === question.correctAnswer);
    }
  };

  const playSound = (isCorrect) => {
    // Create audio context for sound effects
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (isCorrect) {
      // Correct sound - higher pitch
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
    } else {
      // Wrong sound - lower pitch
      oscillator.frequency.value = 300;
      oscillator.type = 'sawtooth';
    }
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  };

  const getOptionClass = (index) => {
    let className = 'option';
    
    if (isAnswered || showResult) {
      if (index === question.correctAnswer) {
        className += ' correct';
      } else if (index === selectedOption && index !== question.correctAnswer) {
        className += ' wrong';
      }
    }
    
    if (selectedOption === index) {
      className += ' selected';
    }
    
    if (isAnswered || showResult) {
      className += ' disabled';
    }
    
    return className;
  };

  return (
    <div className="question-container">
      <div className="timer-container">
        <div className="timer-bar">
          <div 
            className="timer-progress" 
            style={{ width: `${(timeLeft / 10) * 100}%` }}
          ></div>
        </div>
        <span className="timer-text">{timeLeft}s</span>
      </div>
      
      <h2 className="question-text">{question.question}</h2>
      
      <div className="options-container">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={getOptionClass(index)}
            onClick={() => handleOptionClick(index)}
            disabled={isAnswered || showResult}
          >
            <span className="option-label">{String.fromCharCode(65 + index)}.</span>
            <span className="option-text">{option}</span>
            {isAnswered && index === question.correctAnswer && (
              <span className="checkmark">✓</span>
            )}
            {isAnswered && index === selectedOption && index !== question.correctAnswer && (
              <span className="crossmark">✗</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;

