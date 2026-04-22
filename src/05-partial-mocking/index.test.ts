// Uncomment the code below and write your tests
import { mockOne, mockTwo, mockThree, unmockedFunction } from './index';

jest.mock('./index', () => {
  const originalModule =
    jest.requireActual<typeof import('./index')>('./index');
  return {
    ...originalModule,
    __esModule: true,
    mockOne: jest.fn(),
    mockTwo: jest.fn(),
    mockThree: jest.fn(),
  };
});

describe('partial mocking', () => {
  afterAll(() => {
    jest.unmock('./index');
  });

  test('mockOne, mockTwo, mockThree should not log into console', () => {
    const spyLog = jest.spyOn(console, 'log').mockImplementation();
    mockOne();
    expect(spyLog).toHaveBeenCalledTimes(0);
    mockTwo();
    expect(spyLog).toHaveBeenCalledTimes(0);
    mockThree();
    expect(spyLog).toHaveBeenCalledTimes(0);
    spyLog.mockRestore();
  });

  test('unmockedFunction should log into console', () => {
    const spyLog = jest.spyOn(console, 'log').mockImplementation();
    unmockedFunction();
    expect(spyLog).toHaveBeenCalledTimes(1);
    spyLog.mockRestore();
  });
});
