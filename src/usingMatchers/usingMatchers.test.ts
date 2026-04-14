import { describe, expect, test } from 'vitest'
import { data as ObjData } from '../mockData'

describe('learning common matchers', () => {
  test('toBe', () => {
    const temp = { name: 'John Doe', age: 30 }
    expect(ObjData).toEqual(temp);
  })
});

describe('Number comparisons', () => {
    const value = 2+2;
  test('toBeGreaterThan', () => {
    expect(value).toBeGreaterThan(3);
  });

  test('toBeGreaterThanOrEqual', () => {
    expect(value).toBeGreaterThanOrEqual(4);
  });

  test('toBeLessThan', () => {
    expect(value).toBeLessThan(5);
  });

  test('toBeLessThanOrEqual', () => {
    expect(value).toBeLessThanOrEqual(4);
  });
  test('adding floating point numbers', () => {
    const value = 0.1 + 0.2;
    expect(value).toBeCloseTo(0.3, 2);
  });
});

describe("learning common matchers", () => {
    test("null checks", () => {
      const n = null;
      expect(n).toBeUndefined();
      expect(n).toBeFalsy();
      expect(n).toBeNull();
      expect(n).toBeNullable();
    });
})

describe("learning common matchers", () => {
    test("endpoint data has expected fields", () => {
        expect(fetchData).toMatchObject({
            name: expect.any(String),
            age: expect.any(Number),
        });
        expect(fetchData.name).toBe('John Doe');
        expect(fetchData).toHaveProperty('name');
        expect(fetchData).toHaveProperty('name', 'John Doe');
    });
})