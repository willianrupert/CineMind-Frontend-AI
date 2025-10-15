
import type { LoginData, RegisterData, Genre, OnboardingQuestion, Emotion, MovieRecommendation, AuthResponse, OnboardingAnswerPayload, GenreSubmissionPayload, ActiveSet, GeneratedMovie } from './apiTypes';

const API_BASE_URL = 'https://cinemind-api-mj06.onrender.com/api';

const handleResponse = async (response: Response) => {
    const responseText = await response.text();

    if (!response.ok) {
        let errorMessage;
        try {
            const errorBody = JSON.parse(responseText);
            errorMessage = errorBody.detail || JSON.stringify(errorBody);
        } catch (e) {
            errorMessage = responseText.replace(/<[^>]*>?/gm, '').trim();
        }
        throw new Error(errorMessage || `Request failed with status ${response.status}`);
    }

    if (!responseText) {
        return null;
    }

    try {
        return JSON.parse(responseText);
    } catch (e) {
        throw new Error("Failed to parse successful response as JSON.");
    }
};


// --- AUTH ---
export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  const response = await fetch(`${API_BASE_URL}/accounts/token/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
};

export const registerUser = async (data: RegisterData): Promise<any> => {
  const response = await fetch(`${API_BASE_URL}/accounts/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
};


// --- ONBOARDING ---
export const checkAnswersSubmitted = async (token: string): Promise<{ has_submitted: boolean }> => {
    const response = await fetch(`${API_BASE_URL}/accounts/answers/check/`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return handleResponse(response);
}

export const getQuestions = async (token: string): Promise<OnboardingQuestion[]> => {
    const response = await fetch(`${API_BASE_URL}/accounts/questions/`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return handleResponse(response);
};

export const submitAnswers = async (payload: OnboardingAnswerPayload, token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/accounts/answers/submit/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });
    return handleResponse(response);
};

export const checkGenresSelected = async (token: string): Promise<{ has_genres: boolean }> => {
    const response = await fetch(`${API_BASE_URL}/recommendations/genres/check-favorites/`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return handleResponse(response);
};

export const getGenres = async (token: string): Promise<Genre[]> => {
    const response = await fetch(`${API_BASE_URL}/recommendations/genres/`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return handleResponse(response);
}

export const submitFavoriteGenres = async (payload: GenreSubmissionPayload, token: string): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/recommendations/genres/set-favorites/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });
    return handleResponse(response);
}


// --- RECOMMENDATIONS ---
export const getMoods = async (token: string): Promise<Emotion[]> => {
    const response = await fetch(`${API_BASE_URL}/recommendations/moods/`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return handleResponse(response);
};

export const getActiveSet = async (token: string): Promise<ActiveSet> => {
    const response = await fetch(`${API_BASE_URL}/recommendations/active-set/`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return handleResponse(response);
};

export const generateMoviesForMood = async (setId: string, moodId: string, token: string): Promise<GeneratedMovie[]> => {
    const response = await fetch(`${API_BASE_URL}/recommendations/sets/${setId}/generate-for-mood/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ mood_id: moodId })
    });
    return handleResponse(response);
};

// NOTE: This function is deprecated by the new flow but kept for now.
export const generateRecommendation = async (emotionName: string, token: string): Promise<MovieRecommendation> => {
    const response = await fetch(`${API_BASE_URL}/recommendations/generate/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ emotion_name: emotionName })
    });
    return handleResponse(response);
};
