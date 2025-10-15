
import React, { useEffect } from 'react';
// FIX: Corrected import to get MovieRecommendation from the main apiTypes file.
import type { MovieRecommendation } from '../services/apiTypes';

interface RecommendationModalProps {
  movie: MovieRecommendation;
  onClose: () => void;
  onGetAnother: () => void;
  onDismiss: () => void;
}

const RecommendationModal: React.FC<RecommendationModalProps> = ({ movie, onClose, onGetAnother, onDismiss }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#260F21] p-6 sm:p-8 rounded-2xl shadow-2xl border border-[#381127] w-full max-w-4xl mx-auto flex flex-col md:flex-row gap-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <div className="md:w-1/4 flex-shrink-0">
          <img 
            src={movie.poster_url} 
            alt={`Poster for ${movie.title}`}
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
        </div>

        <div className="md:w-3/4 flex flex-col">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#F2B705]">{movie.title} <span className="text-xl text-gray-400 font-normal">({movie.year})</span></h2>
            <p className="text-gray-400 mt-1">{movie.genre}</p>
          </div>
          
          <p className="text-gray-300 my-4 text-justify flex-grow text-sm sm:text-base">{movie.plot}</p>
          
           <div className="bg-black/20 p-4 rounded-lg border-l-4 border-[#F2B705] mt-4">
                <p className="text-sm text-gray-300 italic">"{movie.reason}"</p>
            </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-6">
            <button onClick={onDismiss} className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-md transition-colors">
              Não recomendar esse filme
            </button>
            <button onClick={onGetAnother} className="w-full bg-[#2EC4D9] hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-md transition-colors">
              Outro filme
            </button>
          </div>
        </div>

        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
      </div>
    </div>
  );
};

export default RecommendationModal;
