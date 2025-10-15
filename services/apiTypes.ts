
// --- AUTH ---
export interface LoginData {
  username?: string;
  password?: string;
}

export interface RegisterData {
  username?: string;
  email?: string;
  password?: string;
}

export interface AuthResponse {
    refresh: string;
    access: string;
}

// --- ONBOARDING ---
export interface OnboardingAnswer {
  question_id: string;
  selected_value: number;
}

export interface OnboardingAnswerPayload {
    answers: OnboardingAnswer[];
}

export interface GenreSubmissionPayload {
    genre_ids: string[];
}

export interface Genre {
    id: string;
    name: string;
}

export interface OnboardingQuestion {
  id: string;
  description: string;
  attribute: string;
  first_alternative: string;
  first_alternative_value: number;
  second_alternative: string;
  second_alternative_value: number;
  third_alternative: string | null;
  third_alternative_value: number;
}

// --- RECOMMENDATIONS ---
export interface Emotion {
    id: string;
    name: string;
}

export interface ActiveSet {
  id: string;
  created_at: string;
  is_active: boolean;
  items: any[];
}

export interface MovieMetadata {
  rank: number;
  title: string;
  year: number;
  synopsis: string;
  reason_for_recommendation: string;
  tags: string[];
}

export interface GeneratedMovie {
  id: string;
  title: string;
  rank: number;
  thumbnail_url: string;
  movie_metadata: string; // This is a JSON string
  mood: Emotion;
}

export interface MovieRecommendation {
  id: string; // Changed from number
  title: string;
  year: number;
  plot: string;
  poster_url: string;
  genre: string;
  reason: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  onboarded: boolean;
}
