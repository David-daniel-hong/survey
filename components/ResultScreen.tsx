
import React, { useState, useEffect, useMemo } from 'react';
import type { AnswerScores, AptitudeKey } from '../types';
import { APTITUDE_DESCRIPTIONS } from '../constants';
import getCareerAdvice from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';

interface ResultScreenProps {
  scores: AnswerScores;
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ scores, onRestart }) => {
  const [advice, setAdvice] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const resultKey = useMemo(() => {
    return (Object.keys(scores) as AptitudeKey[]).reduce((a, b) => scores[a] > scores[b] ? a : b);
  }, [scores]);

  useEffect(() => {
    setIsLoading(true);
    getCareerAdvice(resultKey)
      .then(setAdvice)
      .catch((err) => {
        console.error(err);
        setAdvice("결과를 불러오는 중 오류가 발생했습니다.");
      })
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resultKey]);

  const resultInfo = APTITUDE_DESCRIPTIONS[resultKey];

  const renderAdvice = (text: string) => {
    return text.split('\n').map((paragraph, index) => {
        if (paragraph.startsWith('### ')) {
            return <h3 key={index} className="text-xl font-bold text-indigo-700 mt-6 mb-2">{paragraph.replace('### ', '')}</h3>;
        }
        if (paragraph.startsWith('## ')) {
            return <h2 key={index} className="text-2xl font-bold text-gray-800 mt-8 mb-4">{paragraph.replace('## ', '')}</h2>;
        }
        if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
            return <p key={index} className="font-semibold text-gray-700 my-2">{paragraph.replace(/\*\*/g, '')}</p>;
        }
        if (paragraph.startsWith('* ')) {
            return <li key={index} className="ml-5 list-disc text-gray-600">{paragraph.replace('* ', '')}</li>;
        }
        if (paragraph.trim() === '') {
            return null;
        }
        return <p key={index} className="text-gray-600 my-2 leading-relaxed">{paragraph}</p>;
    });
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full animate-fade-in">
      <div className="text-center border-b pb-6 mb-6">
        <p className="text-indigo-600 font-semibold">검사 결과</p>
        <h2 className="text-3xl font-bold text-gray-800 mt-2">{resultInfo.title}</h2>
        <p className="text-lg text-gray-500 mt-2">{resultInfo.description}</p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[300px]">
          <LoadingSpinner />
          <p className="mt-4 text-gray-600 font-semibold">AI가 당신을 위한 맞춤 진로 정보를 만들고 있어요...</p>
        </div>
      ) : (
        <div className="prose prose-indigo max-w-none">
            {renderAdvice(advice)}
        </div>
      )}

      <div className="text-center mt-8 pt-6 border-t">
        <button
          onClick={onRestart}
          className="bg-indigo-600 text-white font-bold py-3 px-10 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transform hover:-translate-y-1 transition-all duration-300 shadow-lg"
        >
          다시 검사하기
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;
