// src/lib/validation.ts

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Sanitize user input to prevent XSS
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }
  
  // Remove potentially dangerous characters
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
}

// Validate task object
export function validateTask(task: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!task.id || typeof task.id !== 'string') {
    errors.push('Task ID is required and must be a string');
  }
  
  if (!task.title || typeof task.title !== 'string' || !task.title.trim()) {
    errors.push('Task title is required and must be a non-empty string');
  }
  
  if (typeof task.completed !== 'boolean') {
    errors.push('Task completion status must be a boolean');
  }
  
  if (!task.createdAt || !(task.createdAt instanceof Date)) {
    errors.push('Task creation date is required and must be a valid Date object');
  }
  
  if (!task.updatedAt || !(task.updatedAt instanceof Date)) {
    errors.push('Task update date is required and must be a valid Date object');
  }
  
  if (!task.userId || typeof task.userId !== 'string') {
    errors.push('Task user ID is required and must be a string');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Validate user object
export function validateUser(user: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!user.id || typeof user.id !== 'string') {
    errors.push('User ID is required and must be a string');
  }
  
  if (!user.email || typeof user.email !== 'string' || !isValidEmail(user.email)) {
    errors.push('Valid user email is required');
  }
  
  if (typeof user.authenticated !== 'boolean') {
    errors.push('User authentication status must be a boolean');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}