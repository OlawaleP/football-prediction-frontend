import axios, { AxiosInstance, AxiosError } from 'axios';
import { ApiError } from '@/types/api.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add any auth headers here if needed
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const apiError: ApiError = {
          message: error.message || 'An unexpected error occurred',
          statusCode: error.response?.status || 500,
          error: error.response?.data as string,
        };

        if (error.response?.status === 404) {
          apiError.message = 'Resource not found';
        } else if (error.response?.status === 500) {
          apiError.message = 'Internal server error';
        } else if (error.code === 'ECONNABORTED') {
          apiError.message = 'Request timeout';
        } else if (error.code === 'ERR_NETWORK') {
          apiError.message = 'Network error - please check your connection';
        }

        return Promise.reject(apiError);
      }
    );
  }

  public get client_instance() {
    return this.client;
  }
}

export const apiService = new ApiService();
export const api = apiService.client_instance;