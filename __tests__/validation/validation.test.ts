// __tests__/validation/validation.test.ts
import { isValidEmail, sanitizeInput, validateTask, validateUser } from '@/lib/validation';

describe('Validation', () => {
  describe('isValidEmail', () => {
    it('should return true for valid emails', () => {
      expect(isValidEmail('user@example.com')).toBe(true);
      expect(isValidEmail('test.user+tag@example.co.uk')).toBe(true);
    });

    it('should return false for invalid emails', () => {
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('user@')).toBe(false);
      expect(isValidEmail('')).toBe(false);
    });
  });

  describe('sanitizeInput', () => {
    it('should sanitize potentially dangerous characters', () => {
      expect(sanitizeInput('<script>alert("xss")</script>')).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
      expect(sanitizeInput('normal text')).toBe('normal text');
      expect(sanitizeInput('')).toBe('');
    });

    it('should trim whitespace', () => {
      expect(sanitizeInput('  spaced text  ')).toBe('spaced text');
    });
  });

  describe('validateTask', () => {
    it('should return valid for correctly formatted task', () => {
      const validTask = {
        id: '1',
        title: 'Test task',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user-1'
      };

      const result = validateTask(validTask);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should return invalid for task with missing properties', () => {
      const invalidTask = {
        id: '1',
        // Missing title
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user-1'
      };

      const result = validateTask(invalidTask);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Task title is required and must be a non-empty string');
    });

    it('should return invalid for task with wrong property types', () => {
      const invalidTask = {
        id: 123, // Should be string
        title: 'Test task',
        completed: 'false', // Should be boolean
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user-1'
      };

      const result = validateTask(invalidTask);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Task ID is required and must be a string');
      expect(result.errors).toContain('Task completion status must be a boolean');
    });
  });

  describe('validateUser', () => {
    it('should return valid for correctly formatted user', () => {
      const validUser = {
        id: 'user-1',
        email: 'user@example.com',
        authenticated: true
      };

      const result = validateUser(validUser);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should return invalid for user with invalid email', () => {
      const invalidUser = {
        id: 'user-1',
        email: 'invalid-email',
        authenticated: true
      };

      const result = validateUser(invalidUser);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Valid user email is required');
    });

    it('should return invalid for user with wrong property types', () => {
      const invalidUser = {
        id: 123, // Should be string
        email: 'user@example.com',
        authenticated: 'true' // Should be boolean
      };

      const result = validateUser(invalidUser);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('User ID is required and must be a string');
      expect(result.errors).toContain('User authentication status must be a boolean');
    });
  });
});