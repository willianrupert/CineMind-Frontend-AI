
import React, { useState, useEffect, useRef } from 'react';
import type { Emotion } from '../../services/apiTypes';

interface HomeScreenProps {
  emotions: Emotion[];
  onSelectEmotion: (emotion: Emotion) => void;
}

const emotionColors: { [key: string]: { gradient: string, shadow: string } } = {
  'Alegria':    { gradient: 'from-yellow-400 to-orange-500', shadow: 'shadow-yellow-500/50' },
  'Tristeza':   { gradient: 'from-blue-500 to-indigo-600',   shadow: 'shadow-blue-500/50' },
  'Curiosidade':{ gradient: 'from-purple-400 to-pink-500',  shadow: 'shadow-purple-500/50' },
  'Medo/Tensão':       { gradient: 'from-gray-700 to-black',        shadow: 'shadow-gray-400/50' },
  'Relaxamento':{ gradient: 'from-green-400 to-teal-500',     shadow: 'shadow-green-500/50' },
  'Default':    { gradient: 'from-pink-500 to-rose-600',   shadow: 'shadow-pink-500/50' },
};

const getEmotionColor = (emotionName: string) => {
    return emotionColors[emotionName] || emotionColors['Default'];
}

const HomeScreen: React.FC<HomeScreenProps> = ({ emotions, onSelectEmotion }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [radius, setRadius] = useState(150);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateRadius = () => {
      if (containerRef.current) {
        const size = Math.min(containerRef.current.offsetWidth, containerRef.current.offsetHeight);
        setRadius(size * 0.35); // Adjust radius based on container size
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  const handleClick = () => {
    setIsExpanded(!isExpanded);
  };
  
  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center" style={{ minHeight: '50vh' }}>
      <div className="relative flex items-center justify-center">
        {/* Central Brain Element */}
        <div
          className="relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#D93F6E] to-[#4a1833] shadow-2xl shadow-[#D93F6E]/30 cursor-pointer transition-all duration-500 ease-in-out"
          style={{ 
            width: isExpanded ? `${radius * 1.2}px` : `${radius}px`,
            height: isExpanded ? `${radius * 1.2}px` : `${radius}px`,
          }}
          onClick={handleClick}
        >
          {/* Rotating Dashed Ring */}
          <div className={`absolute inset-[-15px] border-2 border-dashed border-[#D93F6E]/50 rounded-full animate-spin-slow transition-all duration-500 ${isExpanded ? 'opacity-100 scale-125' : 'opacity-50 scale-100'}`} />
          {/* Inner Glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent"></div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/13320/13320465.png"
            alt="CineMind Brain"
            className="w-1/2 h-1/2 object-contain transition-transform duration-500"
            style={{ transform: isExpanded ? 'scale(0.8)' : 'scale(1)' }}
          />
        </div>

        {/* Emotion Buttons */}
        {emotions.map((emotion, index) => {
          const angle = (index / emotions.length) * 2 * Math.PI; // Distribute evenly in a circle
          const x = Math.cos(angle) * (radius * 1.5);
          const y = Math.sin(angle) * (radius * 1.5);
          const { gradient, shadow } = getEmotionColor(emotion.name);

          return (
            <button
              key={emotion.id}
              onClick={() => onSelectEmotion(emotion)}
              className={`absolute flex items-center justify-center text-center p-1 rounded-full text-white font-bold text-xs shadow-lg transition-all duration-500 ease-in-out bg-gradient-to-br ${gradient} ${shadow} hover:scale-110`}
              style={{
                width: `${radius * 0.6}px`,
                height: `${radius * 0.6}px`,
                transform: `translate(${isExpanded ? x : 0}px, ${isExpanded ? y : 0}px) ${isExpanded ? 'scale(1)' : 'scale(0)'}`,
                opacity: isExpanded ? 1 : 0,
                transitionDelay: `${index * 50}ms`
              }}
            >
              {emotion.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HomeScreen;