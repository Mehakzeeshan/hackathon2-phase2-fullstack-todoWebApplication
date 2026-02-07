// src/lib/constants.ts

// API endpoints
export const API_ENDPOINTS = {
  TASKS: '/api/tasks',
  USERS: '/api/users',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_LOGOUT: '/api/auth/logout',
  AUTH_PROFILE: '/api/auth/profile',
};

// Configuration values
export const CONFIG = {
  // Timeouts in milliseconds
  REQUEST_TIMEOUT: 10000, // 10 seconds
  TOAST_DURATION: 5000, // 5 seconds
  
  // Pagination
  DEFAULT_PAGE_SIZE: 20,
  
  // Retry attempts
  MAX_RETRY_ATTEMPTS: 3,
  
  // Local storage keys
  LOCAL_STORAGE_KEYS: {
    JWT_TOKEN: 'jwt_token',
    USER_PREFERENCES: 'user_preferences',
    OPTIMISTIC_UPDATES: 'optimistic_updates',
  },
};

// Filter options
export const FILTER_OPTIONS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
} as const;

// HTTP status codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
} as const;