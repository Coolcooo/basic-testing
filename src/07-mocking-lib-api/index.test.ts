// Uncomment the code below and write your tests
import axios, { AxiosInstance } from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
const mockedCreate = jest.mocked(axios.create);
const relativePath = '/users';
const dataString = 'test';
const data = { data: dataString };
describe('throttledGetDataFromApi', () => {
  let mockGet: jest.MockedFunction<typeof axios.get>;

  beforeEach(() => {
    jest.useFakeTimers();
    mockGet = jest.fn().mockResolvedValue(data);
    const mockAxiosInstance = {
      get: mockGet,
    } as unknown as AxiosInstance;
    mockedCreate.mockReturnValue(mockAxiosInstance);
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.clearAllMocks();
  });
  test('should create instance with provided base url', async () => {
    const throttled = throttledGetDataFromApi(relativePath);
    jest.advanceTimersByTime(5000);
    await throttled;
    expect(mockedCreate).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const throttled = throttledGetDataFromApi(relativePath);
    jest.advanceTimersByTime(5000);
    await throttled;
    expect(mockGet).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const throttled = throttledGetDataFromApi(relativePath);
    jest.advanceTimersByTime(5000);
    const result = await throttled;
    expect(result).toBe(dataString);
  });
});
