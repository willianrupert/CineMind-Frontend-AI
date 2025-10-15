import React from 'react';

interface RecommendationCardProps {
    title: string;
    description: string;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ title, description }) => {
    return (
        <div className="p-4 border rounded">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
};

export default RecommendationCard;
