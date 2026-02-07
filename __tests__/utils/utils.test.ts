// __tests__/utils/utils.test.ts
import { formatRelativeTime, formatDate, isValidTitle, generateId } from '@/lib/utils';

describe('Utils', () => {
  describe('formatRelativeTime', () => {
    it('should return "just now" for very recent dates', () => {
      const date = new Date(Date.now() - 10000); // 10 seconds ago
      expect(formatRelativeTime(date)).toBe('just now');
    });

    it('should return minutes ago for dates within an hour', () => {
      const date = new Date(Date.now() - 120000); // 2 minutes ago
      expect(formatRelativeTime(date)).toBe('2 minutes ago');
    });

    it('should return hours ago for dates within a day', () => {
      const date = new Date(Date.now() - 3600000); // 1 hour ago
      expect(formatRelativeTime(date)).toBe('1 hour ago');
    });

    it('should return "yesterday" for dates approximately 1 day ago', () => {
      const date = new Date();
      date.setDate(date.getDate() - 1);
      expect(formatRelativeTime(date)).toBe('yesterday');
    });

    it('should return days ago for dates within a week', () => {
      const date = new Date();
      date.setDate(date.getDate() - 3);
      expect(formatRelativeTime(date)).toBe('3 days ago');
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2023-05-15T10:30:00');
      // The exact format depends on the locale, so we'll check if it contains expected elements
      const formatted = formatDate(date);
      expect(formatted).toContain('May'); // Month name
      expect(formatted).toContain('15');  // Day
      expect(formatted).toContain('2023'); // Year
      expect(formatted).toContain('10');  // Hour
      expect(formatted).toContain('30');  // Minute
    });
  });

  describe('isValidTitle', () => {
    it('should return true for valid titles', () => {
      expect(isValidTitle('Valid title')).toBe(true);
      expect(isValidTitle('A')).toBe(true);
    });

    it('should return false for invalid titles', () => {
      expect(isValidTitle('')).toBe(false);
      expect(isValidTitle('   ')).toBe(false);
      expect(isValidTitle('\t\n')).toBe(false);
    });
  });

  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).toBeDefined();
      expect(id2).toBeDefined();
      expect(id1).not.toBe(id2);
    });
  });
});