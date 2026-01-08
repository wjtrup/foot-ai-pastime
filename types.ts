
export interface FootAnalysis {
  title: string;
  memeDebunk: string;
  personalityTraits: string[];
  goldenQuote: string;
  disclaimer: string;
  compatibilityScore: number;
  status: 'success' | 'funny_error';
}

export type AppState = 'home' | 'upload' | 'analyzing' | 'result';
