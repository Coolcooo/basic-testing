// Uncomment the code below and write your tests
import { doStuffByInterval, doStuffByTimeout, readFileAsynchronously } from '.';
import { join } from 'path';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';

jest.mock('path', () => {
  return {
    __esModule: true,
    join: jest.fn(),
  };
});

jest.mock('fs', () => {
  return {
    __esModule: true,
    existsSync: jest.fn(),
  };
});

jest.mock('fs/promises', () => {
  return {
    __esModule: true,
    readFile: jest.fn(),
  };
});

const mockedJoin = jest.mocked(join);
const mockedExistsSync = jest.mocked(existsSync);
const mockedReadFile = jest.mocked(readFile);


describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
    jest.clearAllTimers();
    jest.restoreAllMocks();
  });

  test('should set timeout with provided callback and timeout', () => {
    const spyTimer = jest.spyOn(global, 'setTimeout').mockImplementation();
    const callback = () => {};
    const timeout = 1000;
    doStuffByTimeout(callback, timeout);
    expect(spyTimer).toHaveBeenCalledWith(callback, timeout);
  });

  test('should call callback only after timeout', () => {
    const callback = jest.fn();
    const timeout = 1000;
    doStuffByTimeout(callback, timeout);
    expect(callback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalled();
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
    jest.clearAllTimers();
    jest.restoreAllMocks();
  });

  test('should set interval with provided callback and timeout', () => {
    const spyTimer = jest.spyOn(global, 'setInterval').mockImplementation();
    const callback = () => {};
    const timeout = 1000;
    doStuffByInterval(callback, timeout);
    expect(spyTimer).toHaveBeenCalledWith(callback, timeout);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();
    const timeout = 1000;
    doStuffByInterval(callback, timeout);
    expect(callback).toHaveBeenCalledTimes(0);
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(2);
    jest.advanceTimersByTime(3 * timeout);
    expect(callback).toHaveBeenCalledTimes(5);
  });
});

describe('readFileAsynchronously', () => {
  afterAll(() => {
    jest.clearAllMocks();
  })
  test('should call join with pathToFile', async () => {
    const pathToFile = 'test';
    await readFileAsynchronously(pathToFile);
    expect(mockedJoin).toHaveBeenCalledWith(__dirname, pathToFile);
  });

  test('should return null if file does not exist', async () => {
    mockedExistsSync.mockReturnValue(false);
    const result = await readFileAsynchronously('test');
    expect(result).toBeNull();
  });

  test('should return file content if file exists', async () => {
    const expected = 'Hello World!';
    const buffer = Buffer.from(expected);
    mockedReadFile.mockResolvedValue(buffer);
    mockedExistsSync.mockReturnValue(true);
    const result = await readFileAsynchronously('test');
    expect(result).toBe(expected);
  });
});
