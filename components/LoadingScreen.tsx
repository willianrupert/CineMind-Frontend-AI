import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const PHASE_1_DURATION = 9000;
const PHASE_2_DURATION = 9000;
const TOTAL_DURATION = PHASE_1_DURATION + PHASE_2_DURATION;
const FADE_DURATION = 300; // ms for the text fade
const INTERVAL = 100; // update every 100ms

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [currentText, setCurrentText] = useState("Analisando suas preferências...");
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prev => {
        const next = prev + INTERVAL;
        if (next >= TOTAL_DURATION) {
          clearInterval(timer);
          return TOTAL_DURATION;
        }
        return next;
      });
    }, INTERVAL);
    
    // Schedule the text change
    const textChangeTimeout = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentText("Encontrando filmes perfeitos para você.");
        setIsFading(false);
      }, FADE_DURATION);
    }, PHASE_1_DURATION - FADE_DURATION);


    const completeTimer = setTimeout(onComplete, TOTAL_DURATION);

    return () => {
      clearInterval(timer);
      clearTimeout(textChangeTimeout);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const progress1 = Math.min(100, (elapsedTime / PHASE_1_DURATION) * 100);
  const progress2 = elapsedTime > PHASE_1_DURATION 
    ? Math.min(100, ((elapsedTime - PHASE_1_DURATION) / PHASE_2_DURATION) * 100) 
    : 0;
  
  const currentPhase = elapsedTime < PHASE_1_DURATION ? 1 : 2;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm animate-fade-in">
        <div className="bg-[#260F21] p-8 rounded-2xl shadow-2xl border border-[#381127] w-full max-w-lg flex flex-col items-center justify-center text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/13320/13320465.png"
              alt="Loading..."
              className="w-24 h-24 mb-4 animate-pulse"
            />
          <h2 className={`text-2xl font-bold mb-2 font-serif min-h-[64px] flex items-center justify-center transition-opacity duration-${FADE_DURATION} ${isFading ? 'opacity-0' : 'opacity-100'}`}>
            {currentText}
          </h2>
          <p className="text-gray-400 mb-6">Estamos preparando recomendações perfeitas para você.</p>
          
          <div className="w-full max-w-md space-y-3">
             {/* Bar 1 */}
            <div className="w-full bg-[#381127] rounded-full h-4">
              <div 
                className="bg-gradient-to-r from-[#D93F6E] to-[#F2B705] h-4 rounded-full"
                style={{ width: `${progress1}%`, transition: 'width 0.1s linear' }}
              ></div>
            </div>
             {/* Bar 2 */}
            <div className={`w-full bg-[#381127] rounded-full h-4 transition-opacity duration-500 ${currentPhase === 2 ? 'opacity-100' : 'opacity-0'}`}>
              <div 
                className="bg-gradient-to-r from-[#2EC4D9] to-[#2E82D9] h-4 rounded-full"
                style={{ width: `${progress2}%`, transition: 'width 0.1s linear' }}
              ></div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default LoadingScreen;