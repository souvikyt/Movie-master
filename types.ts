export interface Movie {
  id: number;
  title: string;
  description: string;
  posterUrl: string;
  rating: number;
  duration: string; // e.g., "2h 15m"
  genres: string[]; // Corresponds to category titles
  videoUrl: string;
  releaseDate?: string; // For "Coming Soon" movies
}

export interface User {
  id: number;
  name: string;
  email: string;
  profilePictureUrl: string;
}

export interface Category {
  id: number;
  title: string;
  movies: Movie[];
}

export type ToastMessage = {
  message: string;
  type: 'success' | 'info';
};
