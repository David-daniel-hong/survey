
import React, { useState, useCallback } from 'react';
import StartScreen from './components/StartScreen';
import QuestionCard from './components/QuestionCard';
import ResultScreen from './components/ResultScreen';
import ProgressBar from './components/ProgressBar';
import { QUESTIONS } from './constants';
import type { AptitudeKey, AnswerScores } from './types';

type TestState = 'not-started' | 'in-progress' | 'finished';

const App: React.FC = () => {
  const [testState, setTestState] = useState<TestState>('not-started');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [scores, setScores] = useState<AnswerScores>({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 });

  const handleStart = useCallback(() => {
    setTestState('in-progress');
  }, []);

  const handleAnswer = useCallback((type: AptitudeKey) => {
    setScores(prevScores => ({ ...prevScores, [type]: prevScores[type] + 1 }));
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setTestState('finished');
    }
  }, [currentQuestionIndex]);

  const handleRestart = useCallback(() => {
    setTestState('not-started');
    setCurrentQuestionIndex(0);
    setScores({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 });
  }, []);

  const renderContent = () => {
    switch (testState) {
      case 'not-started':
        return <StartScreen onStart={handleStart} />;
      case 'in-progress':
        return (
          <>
            <ProgressBar current={currentQuestionIndex + 1} total={QUESTIONS.length} />
            <QuestionCard
              question={QUESTIONS[currentQuestionIndex]}
              onAnswer={handleAnswer}
            />
          </>
        );
      case 'finished':
        return <ResultScreen scores={scores} onRestart={handleRestart} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4 font-sans">
        <div className="w-full max-w-2xl mx-auto">
            {renderContent()}
        </div>
        <footer className="text-center text-gray-500 text-sm mt-8">
            © 2024 계열 탐색 연구소. All Rights Reserved.
        </footer>
    </div>
  );
};

export default App;
