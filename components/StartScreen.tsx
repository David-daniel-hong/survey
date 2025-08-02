
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform transition-all hover:scale-105 duration-300">
      <div className="text-indigo-500 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mx-auto">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">나의 흥미와 적성은?</h1>
      <h2 className="text-xl font-semibold text-indigo-600 mb-4">중학생 계열 탐색 검사</h2>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        10개의 간단한 질문에 답하고, 나에게 꼭 맞는 직업 계열을 찾아보세요.
        나의 미래를 탐색하는 즐거운 첫걸음이 될 거예요!
      </p>
      <button
        onClick={onStart}
        className="w-full sm:w-auto bg-indigo-600 text-white font-bold py-3 px-10 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transform hover:-translate-y-1 transition-all duration-300 shadow-lg"
      >
        검사 시작하기
      </button>
    </div>
  );
};

export default StartScreen;
