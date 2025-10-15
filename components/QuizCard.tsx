import React from 'react';

interface QuizCardProps {
    question: string;
}

const QuizCard: React.FC<QuizCardProps> = ({ question }) => {
    return (
        <div className="p-4 border rounded">
            <h3>{question}</h3>
            {/* Answer options */}
        </div>
    );
};

export default QuizCard;
