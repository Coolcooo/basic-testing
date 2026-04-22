// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    const action = Action.Add;
    expect(simpleCalculator({ a: 1, b: 2, action })).toBe(3);
    expect(simpleCalculator({ a: -1, b: 1, action })).toBe(0);
    expect(simpleCalculator({ a: -1, b: -1, action })).toBe(-2);
    expect(simpleCalculator({ a: 0, b: 2, action })).toBe(2);
  });

  test('should subtract two numbers', () => {
    const action = Action.Subtract;
    expect(simpleCalculator({ a: 5, b: 2, action })).toBe(3);
    expect(simpleCalculator({ a: 2, b: 5, action })).toBe(-3);
    expect(simpleCalculator({ a: 0, b: 0, action })).toBe(0);
    expect(simpleCalculator({ a: 0, b: 2, action })).toBe(-2);
    expect(simpleCalculator({ a: 2, b: 0, action })).toBe(2);
  });

  test('should multiply two numbers', () => {
    const action = Action.Multiply;
    expect(simpleCalculator({ a: 5, b: 2, action })).toBe(10);
    expect(simpleCalculator({ a: 2, b: 5, action })).toBe(10);
    expect(simpleCalculator({ a: -2, b: 5, action })).toBe(-10);
    expect(simpleCalculator({ a: 0, b: 0, action })).toBe(0);
    expect(simpleCalculator({ a: 0, b: 2, action })).toBe(0);
    expect(simpleCalculator({ a: 2, b: 0, action })).toBe(0);
  });

  test('should divide two numbers', () => {
    const action = Action.Divide;
    expect(simpleCalculator({ a: 10, b: 2, action })).toBe(5);
    expect(simpleCalculator({ a: 2, b: 5, action })).toBe(0.4);
    expect(simpleCalculator({ a: -2, b: 5, action })).toBe(-0.4);
    expect(simpleCalculator({ a: 0, b: 0, action })).toBeNaN();
    expect(simpleCalculator({ a: 0, b: 2, action })).toBe(0);
    expect(simpleCalculator({ a: 2, b: 0, action })).toBe(Infinity);
    expect(simpleCalculator({ a: 2, b: -0, action })).toBe(-Infinity);
  });

  test('should exponentiate two numbers', () => {
    const action = Action.Exponentiate;
    expect(simpleCalculator({ a: 10, b: 2, action })).toBe(100);
    expect(simpleCalculator({ a: 2, b: 5, action })).toBe(32);
    expect(simpleCalculator({ a: 2, b: -5, action })).toBe(1 / 32);
    expect(simpleCalculator({ a: -2, b: 5, action })).toBe(-32);
    expect(simpleCalculator({ a: 0, b: 0, action })).toBe(1);
    expect(simpleCalculator({ a: 0, b: 2, action })).toBe(0);
    expect(simpleCalculator({ a: 2, b: 0, action })).toBe(1);
    expect(simpleCalculator({ a: 2, b: -0, action })).toBe(1);
  });

  test('should return null for invalid action', () => {
    const action = 'test null';
    expect(simpleCalculator({ a: 10, b: 2, action })).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    const action = Action.Exponentiate;
    expect(simpleCalculator({ a: '10', b: 2, action })).toBeNull();
    expect(simpleCalculator({ a: 10, b: '2', action })).toBeNull();
    expect(simpleCalculator({ a: null, b: 2, action })).toBeNull();
  });
});
