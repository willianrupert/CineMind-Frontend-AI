
import React, { useState } from 'react';
import type { Genre } from '../../services/apiTypes';

interface GenreSelectionProps {
  genres: Genre[];
  onComplete: (selectedGenreIds: string[]) => void;
}

const GenreSelection: React.FC<GenreSelectionProps> = ({ genres, onComplete }) => {
  const [selectedGenreIds, setSelectedGenreIds] = useState<Set<string>>(new Set());

  const toggleGenre = (genreId: string) => {
    setSelectedGenreIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(genreId)) {
        newSet.delete(genreId);
      } else {
        newSet.add(genreId);
      }
      return newSet;
    });
  };

  const handleSubmit = () => {
    // Backend seems to not enforce a minimum, but we can keep it on the frontend for good UX
    if (selectedGenreIds.size > 0) {
      onComplete(Array.from(selectedGenreIds));
    } else {
      alert("Por favor, selecione pelo menos 1 gênero.");
    }
  };

  return (
    <div className="bg-[#260F21] p-6 sm:p-8 rounded-2xl shadow-2xl animate-fade-in border border-[#381127] w-full max-w-2xl">
      <h2 className="text-center text-2xl sm:text-3xl font-bold mb-2 font-serif">Selecione seus gêneros favoritos</h2>
      <p className="text-center text-gray-400 mb-8">Escolha quantos quiser para começar.</p>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
        {genres.map(genre => {
          const isSelected = selectedGenreIds.has(genre.id);
          return (
            <button
              key={genre.id}
              onClick={() => toggleGenre(genre.id)}
              className={`p-4 rounded-lg font-semibold transition-all duration-200 border-2 ${
                isSelected 
                  ? 'bg-[#D93F6E] border-[#F2B705] text-white scale-105 shadow-lg' 
                  : 'bg-[#381127] border-transparent hover:border-[#D93F6E]'
              }`}
            >
              {genre.name}
            </button>
          );
        })}
      </div>

      <button
        onClick={handleSubmit}
        disabled={selectedGenreIds.size === 0}
        className="w-full bg-[#F2B705] text-[#381127] font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continuar ({selectedGenreIds.size})
      </button>
    </div>
  );
};

export default GenreSelection;
