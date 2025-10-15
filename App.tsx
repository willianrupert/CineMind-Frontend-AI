
import React, { useState, useEffect } from 'react';
import Background from './components/Background';
import Header from './components/Header';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import GenreSelection from './components/onboarding/GenreSelection';
import OnboardingQuiz from './components/onboarding/OnboardingQuiz';
import LoadingScreen from './components/LoadingScreen';
import HomeScreen from './components/home/HomeScreen';
import RecommendationModal from './components/RecommendationModal';
import ErrorMessage from './components/ErrorMessage';
import * as apiService from './services/apiService';
import type { Genre, Emotion, OnboardingQuestion, MovieRecommendation, OnboardingAnswer, MovieMetadata } from './services/apiTypes';

type AppState = 'auth' | 'register' | 'checking_status' | 'onboarding_genres' | 'onboarding_quiz' | 'home';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('auth');
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string>('');
  
  // Dynamic data from backend
  const [genres, setGenres] = useState<Genre[]>([]);
  const [questions, setQuestions] = useState<OnboardingQuestion[]>([]);
  const [emotions, setEmotions] = useState<Emotion[]>([]);
  
  // Recommendation state
  const [isLoadingRecommendation, setIsLoadingRecommendation] = useState(false);
  const [recommendations, setRecommendations] = useState<MovieRecommendation[]>([]);
  const [currentRecommendationIndex, setCurrentRecommendationIndex] = useState(0);
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);

  useEffect(() => {
    const fetchEmotions = async () => {
      if (appState === 'home' && token) {
        try {
          const fetchedEmotions = await apiService.getMoods(token);
          setEmotions(fetchedEmotions);
        } catch (err: any) {
          handleError(`Erro ao carregar os humores: ${err.message}`, false);
        }
      }
    };
    fetchEmotions();
  }, [appState, token]);

  const handleError = (message: string, resetToAuth: boolean = true) => {
    setError(message);
    if (resetToAuth) {
      setToken(null);
      setAppState('auth');
    }
  };

  const checkQuizStatus = async (accessToken: string) => {
    try {
      const { has_submitted } = await apiService.checkAnswersSubmitted(accessToken);
      if (has_submitted) {
        await checkGenreStatus(accessToken); // Quiz done, check genres
      } else {
        const fetchedQuestions = await apiService.getQuestions(accessToken);
        setQuestions(fetchedQuestions);
        setAppState('onboarding_quiz');
      }
    } catch (err: any) {
        handleError(`Erro ao verificar o status do quiz: ${err.message}`);
    }
  };

  const checkGenreStatus = async (accessToken: string) => {
    try {
      const { has_genres } = await apiService.checkGenresSelected(accessToken);
      if (has_genres) {
        setAppState('home'); // Both onboarding steps done
      } else {
        const fetchedGenres = await apiService.getGenres(accessToken);
        setGenres(fetchedGenres);
        setAppState('onboarding_genres');
      }
    } catch (err: any) {
        handleError(`Erro ao verificar os gêneros favoritos: ${err.message}`);
    }
  };

  const handleLoginSuccess = async (accessToken: string) => {
    setToken(accessToken);
    setAppState('checking_status');
    setError('');
    await checkQuizStatus(accessToken);
  };

  const handleGenreSelectionComplete = async (genreIds: string[]) => {
    if (!token) {
        handleError("Sessão expirada. Por favor, faça login novamente.");
        return;
    }
    try {
      await apiService.submitFavoriteGenres({ genre_ids: genreIds }, token);
      setAppState('home');
    } catch (err: any) {
      handleError(`Erro ao salvar gêneros: ${err.message}`, false);
    }
  };

  const handleQuizComplete = async (answers: OnboardingAnswer[]) => {
    if (!token) {
      handleError("Sessão expirada. Por favor, faça login novamente.");
      return;
    }
    try {
      await apiService.submitAnswers({ answers }, token);
      await checkGenreStatus(token); // After submitting answers, check genres
    // FIX: Corrected a malformed catch block which was causing a cascade of parsing errors.
    } catch (err: any) {
      handleError(`Erro ao enviar respostas: ${err.message}`, false);
    }
  };
  
  const handleSelectEmotion = async (emotion: Emotion) => {
    if (!token) {
        handleError("Não foi possível gerar a recomendação. Tente fazer login novamente.");
        return;
    }
    setIsLoadingRecommendation(true);
    setRecommendations([]);
    setSelectedEmotion(emotion);
    try {
        // Step 1: Get active set
        const activeSet = await apiService.getActiveSet(token);
        const setId = activeSet.id;

        // Step 2: Generate movies for the selected mood
        const generatedMovies = await apiService.generateMoviesForMood(setId, emotion.id, token);

        if (!generatedMovies || generatedMovies.length === 0) {
          throw new Error("Não foram encontrados filmes para este humor. Tente novamente.");
        }

        // Step 3: Parse and map movies into a displayable format
        const displayableMovies: MovieRecommendation[] = generatedMovies
          .sort((a, b) => a.rank - b.rank) // Sort by rank to ensure order
          .map(movie => {
              try {
                  const metadata: MovieMetadata = JSON.parse(movie.movie_metadata);
                  return {
                      id: movie.id,
                      title: movie.title,
                      year: metadata.year,
                      plot: metadata.synopsis,
                      poster_url: movie.thumbnail_url,
                      genre: metadata.tags.join(', '),
                      reason: metadata.reason_for_recommendation,
                  };
              } catch (e) {
                  console.error("Failed to parse movie metadata:", movie.movie_metadata, e);
                  return null;
              }
          })
          .filter((movie): movie is MovieRecommendation => movie !== null);

        if (displayableMovies.length === 0) {
          throw new Error("Não foi possível processar as recomendações recebidas.");
        }

        setRecommendations(displayableMovies);
        setCurrentRecommendationIndex(0);

    } catch (err: any) {
        setError(`Erro ao gerar recomendação: ${err.message}`);
        // Clear recommendations on error to hide modal
        setRecommendations([]);
    } finally {
        setIsLoadingRecommendation(false);
    }
  }

  const handleGetAnother = () => {
    if (recommendations.length > 0) {
      setCurrentRecommendationIndex(prev => (prev + 1) % recommendations.length);
    }
  };

  const handleDismissRecommendation = () => {
    if (recommendations.length <= 1) {
      setRecommendations([]); // Close modal if it's the last one
      return;
    }

    const newRecommendations = recommendations.filter(
      (_, index) => index !== currentRecommendationIndex
    );

    // If we remove the last item in the list, wrap around to the first.
    // Otherwise, the current index will now point to the next item.
    const newIndex = currentRecommendationIndex >= newRecommendations.length 
      ? 0 
      : currentRecommendationIndex;

    setRecommendations(newRecommendations);
    setCurrentRecommendationIndex(newIndex);
  };


  const renderContent = () => {
      switch(appState) {
          case 'auth':
              return <Login onLoginSuccess={handleLoginSuccess} onNavigateToRegister={() => setAppState('register')} />;
          case 'register':
              return <Register onRegisterSuccess={() => setAppState('auth')} onNavigateToLogin={() => setAppState('auth')} />;
          case 'checking_status':
                return <div className="text-center text-white"><div className="w-8 h-8 border-2 border-t-2 border-gray-600 border-t-white rounded-full animate-spin mx-auto mb-4"></div>Verificando seu perfil...</div>;
          case 'onboarding_genres':
              return genres.length > 0 ? <GenreSelection genres={genres} onComplete={handleGenreSelectionComplete} /> : <div className="text-white">Carregando gêneros...</div>;
          case 'onboarding_quiz':
              return questions.length > 0 ? <OnboardingQuiz questions={questions} onComplete={handleQuizComplete} /> : <div className="text-white">Carregando perguntas...</div>;
          case 'home':
              return <HomeScreen emotions={emotions} onSelectEmotion={handleSelectEmotion} />;
          default:
              return <Login onLoginSuccess={handleLoginSuccess} onNavigateToRegister={() => setAppState('register')} />;
      }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#100812] text-white font-sans overflow-x-hidden">
      <Background />
      <Header />
      {error && <ErrorMessage message={error} onDismiss={() => setError('')} />}
      <main className="relative z-10 flex items-center justify-center min-h-screen pt-24 pb-12">
        {renderContent()}
      </main>
      {isLoadingRecommendation && <LoadingScreen onComplete={() => { /* Modal controls itself */ }} />}
      {recommendations.length > 0 && !isLoadingRecommendation && selectedEmotion && (
          <RecommendationModal
            movie={recommendations[currentRecommendationIndex]}
            onClose={() => setRecommendations([])}
            onGetAnother={handleGetAnother}
            onDismiss={handleDismissRecommendation}
          />
      )}
    </div>
  );
};

export default App;
