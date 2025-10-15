
import React, { useState } from 'react';
import type { OnboardingQuestion, OnboardingAnswer } from '../../services/apiTypes';

interface OnboardingQuizProps {
  questions: OnboardingQuestion[];
  onComplete: (answers: OnboardingAnswer[]) => void;
}

const buttonColors = [
  'bg-[#D93F6E] hover:bg-pink-700 border-[#D93F6E]',
  'bg-[#2EC4D9] hover:bg-cyan-600 border-[#2EC4D9]',
  'bg-[#F2B705] hover:bg-yellow-500 border-[#F2B705]',
];

const OnboardingQuiz: React.FC<OnboardingQuizProps> = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<OnboardingAnswer[]>([]);

  const handleAnswer = (selectedValue: number) => {
    const currentQuestion = questions[currentQuestionIndex];
    const newAnswers = [...answers, { question_id: currentQuestion.id, selected_value: selectedValue }];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  
  const options = [
    { text: currentQuestion.first_alternative, value: currentQuestion.first_alternative_value },
    { text: currentQuestion.second_alternative, value: currentQuestion.second_alternative_value },
  ];

  if (currentQuestion.third_alternative) {
    options.push({ text: currentQuestion.third_alternative, value: currentQuestion.third_alternative_value });
  }

  return (
    <div className="bg-[#260F21] p-6 sm:p-8 rounded-2xl shadow-2xl animate-fade-in border border-[#381127] w-full max-w-xl">
      <h3 className="text-center text-sm text-gray-400 mb-2">
        Pergunta {currentQuestionIndex + 1} de {questions.length}
      </h3>
      <div className="w-full bg-[#381127] rounded-full h-2.5 mb-6">
        <div className="bg-[#D93F6E] h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}></div>
      </div>

      <h2 className="text-center text-xl sm:text-2xl font-bold mb-8 font-serif min-h-[64px] flex items-center justify-center">
        {currentQuestion.description}
      </h2>
      
      <div className="flex flex-col items-center space-y-4">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option.value)}
            className={`w-full max-w-md p-4 rounded-lg text-white font-semibold transition-transform duration-200 border-2 hover:scale-105 ${buttonColors[index % buttonColors.length]}`}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
};

export default OnboardingQuiz;
