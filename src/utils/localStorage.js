const BEST_SCORE_KEY = 'memoryMatchBestScore';

export const getBestScore = () => {
  try {
    const stored = localStorage.getItem(BEST_SCORE_KEY);
    return stored ? parseInt(stored, 10) : Infinity;
  } catch (error) {
    console.warn('Failed to get best score from localStorage:', error);
    return Infinity;
  }
};

export const setBestScore = (score) => {
  try {
    localStorage.setItem(BEST_SCORE_KEY, score.toString());
  } catch (error) {
    console.warn('Failed to save best score to localStorage:', error);
  }
};

export const clearBestScore = () => {
  try {
    localStorage.removeItem(BEST_SCORE_KEY);
  } catch (error) {
    console.warn('Failed to clear best score from localStorage:', error);
  }
};