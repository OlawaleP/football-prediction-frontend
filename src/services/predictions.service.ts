import { api } from './api';
import { PredictionsResponse } from '@/types/prediction.types';
import { API_ENDPOINTS } from '@/utils/constants';

export class PredictionsService {
  static async getPredictions(date: string): Promise<PredictionsResponse> {
    try {
      const response = await api.get<PredictionsResponse>(
        `${API_ENDPOINTS.PREDICTIONS}?date=${date}`
      );
      console.log('Predictions fetched:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching predictions:', error);
      throw error;
    }
  }

  static async getPredictionsWithCache(date: string): Promise<PredictionsResponse> {
    const cacheKey = `predictions-${date}`;
    
    const cachedData = sessionStorage.getItem(cacheKey);
    console.log('Cached data:', cachedData);
    
    if (cachedData) {
      try {
        const parsed = JSON.parse(cachedData);
        if (Date.now() - parsed.timestamp < 3600000) {
          return { ...parsed.data, cached: true };
        }
      } catch (error) {
        console.warn('Error parsing cached data:', error);
      }
    }

    const response = await this.getPredictions(date);
    
    sessionStorage.setItem(cacheKey, JSON.stringify({
      data: response,
      timestamp: Date.now(),
    }));

    return response;
  }
}

