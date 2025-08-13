export interface Prediction {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeWinChance: number;
  matchTime: string;
  competition: string;
  date: string;
  venue?: string;
  round?: string;
  awayWinChance?: number;
  drawChance?: number;
  country?: string;
  homeWinOdds?: number;
  awayWinOdds?: number;
}

export interface PredictionsResponse {
  success: boolean;
  data: Prediction[];
  count: number;
  date: string;
  cached?: boolean;
  message?: string;
}