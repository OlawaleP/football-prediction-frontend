import { useState, useEffect } from 'react';
import { PredictionsService } from '@/services/predictions.service';
import { Prediction, PredictionsResponse } from '@/types/prediction.types';
import { ApiError } from '@/types/api.types';

interface UsePredictionsReturn {
  predictions: Prediction[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  cached: boolean;
}

export const usePredictions = (date: string | null): UsePredictionsReturn => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [cached, setCached] = useState<boolean>(false);

  const fetchPredictions = async (targetDate: string) => {
    setLoading(true);
    setError(null);

    try {
      const response: PredictionsResponse = await PredictionsService.getPredictionsWithCache(targetDate);

      console.log('Response from service in Hook:', response);
      
      if (response.data) {
        setPredictions(response.data || []);
        setCached(response.cached || false);
      } else {
        setError(response.message || 'Failed to fetch predictions');
        setPredictions([]);
      }
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'An error occurred while fetching predictions');
      setPredictions([]);
      setCached(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (date) {
      fetchPredictions(date);
    } else {
      setPredictions([]);
      setError(null);
      setCached(false);
    }
  }, [date]);

  const refetch = () => {
    if (date) {
      sessionStorage.removeItem(`predictions-${date}`);
      fetchPredictions(date);
    }
  };

  return {
    predictions,
    loading,
    error,
    refetch,
    cached,
  };
};