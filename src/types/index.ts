// src/types/index.ts

// Task entity representing a user's to-do item
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

// User entity representing an authenticated user
export interface User {
  id: string;
  name?: string;
  email: string;
  authenticated: boolean;
  token?: string; // JWT token for session management (client-side only)
}

// Filter State values for the task list view
export type FilterState = 'all' | 'active' | 'completed';

// UI State managed on the client side for UI interactions
export interface UIState {
  currentFilter: FilterState;
  isLoading: boolean;
  optimisticUpdates: Map<string, Task>;
  toastMessages: ToastMessage[];
}

// Toast notification message
export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

// API Response structure
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Task creation request payload
export interface CreateTaskRequest {
  title: string;
  userId: string;
}

// Task update request payload
export interface UpdateTaskRequest {
  id: string;
  title?: string;
  completed?: boolean;
}