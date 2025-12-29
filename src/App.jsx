import { useState } from 'react';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { questions } from './data/questions';
import './App.css';

function App() {
  const [quizState, setQuizState] = useState('quiz'); // 'quiz' or 'result'
  const [selectedOptions, setSelectedOptions] = useState({});

  const handleQuizComplete = (options) => {
    setSelectedOptions(options);
    setQuizState('result');
  };

  const restartQuiz = () => {
    setSelectedOptions({});
    setQuizState('quiz');
  };

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">🧠 Quiz App</h1>
          <p className="app-subtitle">Test your knowledge!</p>
        </header>

        <main className="app-main">
          {quizState === 'quiz' ? (
            <Quiz 
              questions={questions} 
              onQuizComplete={handleQuizComplete}
            />
          ) : (
            <Result 
              questions={questions}
              selectedOptions={selectedOptions}
              onRestart={restartQuiz}
            />
          )}
        </main>

        <footer className="app-footer">
          <p>Made with React + Vite</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

