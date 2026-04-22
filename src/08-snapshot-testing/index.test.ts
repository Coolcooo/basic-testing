// Uncomment the code below and write your tests
import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  // Check match by expect(...).toStrictEqual(...)
  test('should generate linked list from values 1', () => {
    const result = generateLinkedList([1, 2, 3]);
    expect(result.value).toStrictEqual(1);
    expect(result.next?.value).toStrictEqual(2);
    expect(result.next?.next?.value).toStrictEqual(3);
    expect(result.next?.next?.next?.value).toBeNull();
    expect(result.next?.next?.next?.next).toBeNull();
  });

  // Check match by comparison with snapshot
  test('should generate linked list from values 2', () => {
    const result = generateLinkedList([3, 4, 5, 6]);
    expect(result).toMatchSnapshot();
  });
});
