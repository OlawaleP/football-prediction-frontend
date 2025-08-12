export const API_ENDPOINTS = {
  PREDICTIONS: '/predictions',
} as const;

export const DATE_FORMAT = 'yyyy-MM-dd';
export const DISPLAY_DATE_FORMAT = 'MMMM d, yyyy';
export const TIME_FORMAT = 'HH:mm';

export const DEBOUNCE_DELAY = 300;
export const MIN_WIN_CHANCE = 50;

export const COMPETITION_COLORS: Record<string, string> = {
  'Premier League': 'bg-purple-100 text-purple-800',
  'La Liga': 'bg-yellow-100 text-yellow-800',
  'Serie A': 'bg-blue-100 text-blue-800',
  'Bundesliga': 'bg-red-100 text-red-800',
  'Ligue 1': 'bg-indigo-100 text-indigo-800',
  'Champions League': 'bg-green-100 text-green-800',
  'Europa League': 'bg-orange-100 text-orange-800',
  default: 'bg-gray-100 text-gray-800',
};