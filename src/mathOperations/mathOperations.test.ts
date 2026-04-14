import { describe, test, expect } from 'vitest';
import { add, subtract, multiply, divide } from './mathOperations';

describe('mathOperations', () => {
  describe('add', () => {
    test('should add two positive numbers', {tags: ['frontend']}, () => {
      expect(add(2, 3)).toBe(5);
    });

    test('should add positive and negative numbers', () => {
      expect(add(5, -3)).toBe(2);
    });

    test('should add two negative numbers', () => {
      expect(add(-5, -3)).toBe(-8);
    });

    test('should add zero', () => {
      expect(add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('should subtract two positive numbers', {tags: ['backend']}, () => {
      expect(subtract(5, 3)).toBe(2);
    });

    test('should subtract positive and negative numbers', () => {
      expect(subtract(5, -3)).toBe(8);
    });

    test('should subtract two negative numbers', () => {
      expect(subtract(-5, -3)).toBe(-2);
    });

    test('should subtract zero', () => {
      expect(subtract(5, 0)).toBe(5);
    });
  });

  describe('multiply', () => {
    test('should multiply two positive numbers', () => {
      expect(multiply(4, 3)).toBe(12);
    });

    test('should multiply positive and negative numbers', () => {
      expect(multiply(4, -3)).toBe(-12);
    });

    test('should multiply two negative numbers', () => {
      expect(multiply(-4, -3)).toBe(12);
    });

    test('should multiply by zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('should divide two positive numbers', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('should divide positive and negative numbers', () => {
      expect(divide(10, -2)).toBe(-5);
    });

    test('should divide two negative numbers', () => {
      expect(divide(-10, -2)).toBe(5);
    });

    test('should return decimal result', () => {
      expect(divide(5, 2)).toBe(2.5);
    });

    test('should throw error when dividing by zero', { tags: ['db'] }, () => {
      expect(() => divide(5, 0)).toThrow('Division by zero');
    });
  });
});
