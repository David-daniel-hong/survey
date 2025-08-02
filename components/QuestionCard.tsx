
import React from 'react';
import type { Question, AptitudeKey } from '../types';

interface QuestionCardProps {
  question: Question;
  onAnswer: (type: AptitudeKey) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full animate-fade-in">
        <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">어떤 활동이 더 끌리나요?</h2>
            <p className="text-gray-500 mt-1">두 가지 보기 중 더 마음이 가는 쪽을 선택해주세요.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((option, index) => (
                <button
                    key={index}
                    onClick={() => onAnswer(option.type)}
                    className="group flex flex-col items-center justify-center p-6 min-h-[160px] text-center bg-gray-50 rounded-xl border-2 border-transparent hover:border-indigo-500 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300 transform hover:scale-105"
                >
                    <p className="text-lg font-semibold text-gray-700 group-hover:text-indigo-600">
                        {option.text}
                    </p>
                </button>
            ))}
        </div>
    </div>
  );
};

export default QuestionCard;
