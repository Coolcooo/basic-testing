// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: -1, b: 1, action: Action.Add, expected: 0 },
  { a: -1, b: -1, action: Action.Add, expected: -2 },
  { a: 0, b: 2, action: Action.Add, expected: 2 },
  { a: 5, b: 2, action: Action.Subtract, expected: 3 },
  { a: 2, b: 5, action: Action.Subtract, expected: -3 },
  { a: 0, b: 0, action: Action.Subtract, expected: 0 },
  { a: 0, b: 2, action: Action.Subtract, expected: -2 },
  { a: 2, b: 0, action: Action.Subtract, expected: 2 },
  { a: 5, b: 2, action: Action.Multiply, expected: 10 },
  { a: 2, b: 5, action: Action.Multiply, expected: 10 },
  { a: -2, b: 5, action: Action.Multiply, expected: -10 },
  { a: 0, b: 0, action: Action.Multiply, expected: 0 },
  { a: 0, b: 2, action: Action.Multiply, expected: 0 },
  { a: 2, b: 0, action: Action.Multiply, expected: 0 },
  { a: 10, b: 2, action: Action.Divide, expected: 5 },
  { a: 2, b: 5, action: Action.Divide, expected: 0.4 },
  { a: -2, b: 5, action: Action.Divide, expected: -0.4 },
  { a: 0, b: 0, action: Action.Divide, expected: NaN },
  { a: 0, b: 2, action: Action.Divide, expected: 0 },
  { a: 2, b: 0, action: Action.Divide, expected: Infinity },
  { a: 2, b: -0, action: Action.Divide, expected: -Infinity },
  { a: 10, b: 2, action: Action.Exponentiate, expected: 100 },
  { a: 2, b: 5, action: Action.Exponentiate, expected: 32 },
  { a: 2, b: -5, action: Action.Exponentiate, expected: 1 / 32 },
  { a: -2, b: 5, action: Action.Exponentiate, expected: -32 },
  { a: 0, b: 0, action: Action.Exponentiate, expected: 1 },
  { a: 0, b: 2, action: Action.Exponentiate, expected: 0 },
  { a: 2, b: 0, action: Action.Exponentiate, expected: 1 },
  { a: 2, b: -0, action: Action.Exponentiate, expected: 1 },
  { a: 2, b: -0, action: 'test null', expected: null },
  { a: '10', b: 2, action: Action.Exponentiate, expected: null },
  { a: 10, b: '2', action: Action.Exponentiate, expected: null },
  { a: null, b: 2, action: Action.Exponentiate, expected: null },
];

describe('simpleCalculator', () => {
  // This test case is just to run this test suite, remove it when you write your own tests
  test.concurrent.each(testCases)(
    'should execute $action between $a and $b',
    async ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
  // Consider to use Jest table tests API to test all cases above
});
