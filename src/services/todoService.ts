import { Todo, TodoRequest, TodoResponse, TodoListResponse } from '@/types/todo';

// Re-export the types so they can be imported from this module
export type { Todo, TodoRequest, TodoResponse, TodoListResponse };

// Base API URL - in a real app, this would come from environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

// Helper function to get the auth token from wherever it's stored
const getAuthToken = (): string | null => {
  // In a real implementation, this would retrieve the token from cookies, localStorage, etc.
  // For now, we'll return a placeholder
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth-token');
  }
  return null;
};

// Helper function to create headers with auth token
const getHeaders = (): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

// Fetch all todos for the authenticated user
export const fetchTodos = async (status?: 'all' | 'pending' | 'completed'): Promise<TodoListResponse> => {
  let url = `${API_BASE_URL}/todos`;
  if (status && status !== 'all') {
    url += `?status=${status}`;
  }

  const response = await fetch(url, {
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch todos: ${response.status}`);
  }

  return response.json();
};

// Create a new todo
export const createTodo = async (todoData: TodoRequest): Promise<TodoResponse> => {
  const response = await fetch(`${API_BASE_URL}/todos`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(todoData),
  });

  if (!response.ok) {
    throw new Error(`Failed to create todo: ${response.status}`);
  }

  return response.json();
};

// Update an existing todo
export const updateTodo = async (id: string, todoData: Partial<TodoRequest>): Promise<TodoResponse> => {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(todoData),
  });

  if (!response.ok) {
    throw new Error(`Failed to update todo: ${response.status}`);
  }

  return response.json();
};

// Delete a todo
export const deleteTodo = async (id: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Failed to delete todo: ${response.status}`);
  }
};

// Fetch current session info
export const fetchSession = async () => {
  const response = await fetch(`${API_BASE_URL}/auth/session`, {
    headers: getHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch session: ${response.status}`);
  }

  return response.json();
};