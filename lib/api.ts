import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { authClient } from './auth';

// Create an axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1',
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    // Get the current session/token
    const sessionResult = await authClient.getSession();

    if (sessionResult.session?.token) {
      // Attach the token to the Authorization header
      config.headers.Authorization = `Bearer ${sessionResult.session.token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401 Unauthorized responses
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // If the response is successful, return it as is
    return response;
  },
  (error) => {
    // If the error is a 401 Unauthorized
    if (error.response?.status === 401) {
      // Clear the local session
      // In a real app, you would call authClient.signOut()
      console.log('Unauthorized access - logging out');

      // Redirect to login page
      if (typeof window !== 'undefined') {
        window.location.href = '/login'; // Adjust the login page URL as needed
      }
    }

    // Return the error to be handled by the calling function
    return Promise.reject(error);
  }
);

// Export the API client instance
export default apiClient;

// Export specific API functions for tasks
export const taskApi = {
  // Get all tasks for the authenticated user
  getTasks: async (): Promise<AxiosResponse> => {
    return apiClient.get('/tasks');
  },

  // Create a new task
  createTask: async (taskData: any): Promise<AxiosResponse> => {
    return apiClient.post('/tasks', taskData);
  },

  // Update a task
  updateTask: async (taskId: string, taskData: any): Promise<AxiosResponse> => {
    return apiClient.put(`/tasks/${taskId}`, taskData);
  },

  // Delete a task
  deleteTask: async (taskId: string): Promise<AxiosResponse> => {
    return apiClient.delete(`/tasks/${taskId}`);
  },

  // Toggle task completion status
  toggleTaskCompletion: async (taskId: string): Promise<AxiosResponse> => {
    return apiClient.patch(`/tasks/${taskId}/toggle-complete`);
  }
};

// Export specific API functions for authentication
export const authApi = {
  // Login user
  login: async (email: string, password: string): Promise<AxiosResponse> => {
    return apiClient.post('/auth/login', { email, password });
  },

  // Signup user
  signup: async (email: string, password: string, name?: string): Promise<AxiosResponse> => {
    return apiClient.post('/auth/signup', { email, password, name });
  },

  // Get current user info
  getUserInfo: async (): Promise<AxiosResponse> => {
    return apiClient.get('/auth/me');
  }
};