// Uncomment the code below and write your tests
import {
  throwError,
  resolveValue,
  MyAwesomeError,
  rejectCustomError,
  throwCustomError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    const expectedString = 'test value';
    const resolvedString = await resolveValue(expectedString);
    expect(resolvedString).toEqual(expectedString);

    const expectedNumber = 25;
    const resolvedNumber = await resolveValue(expectedNumber);
    expect(resolvedNumber).toEqual(expectedNumber);
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    const expectedString = 'Oops? something went wrong';
    const testThrow = () => {
      throwError(expectedString);
    };
    expect(testThrow).toThrow(expectedString);
  });

  test('should throw error with default message if message is not provided', () => {
    const expectedString = 'Oops!';
    const testThrow = () => {
      throwError(expectedString);
    };
    expect(testThrow).toThrow(expectedString);
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(throwCustomError).toThrow(MyAwesomeError);
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    await expect(rejectCustomError).rejects.toThrow(MyAwesomeError);
  });
});
