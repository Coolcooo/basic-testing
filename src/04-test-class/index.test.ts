// Uncomment the code below and write your tests

const mockRandom = jest.fn();

jest.mock('lodash', () => ({
  random: mockRandom,
}));

import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const expectedValue = 100;
    const bankAccount = getBankAccount(expectedValue);
    expect(bankAccount.getBalance()).toBe(expectedValue);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const bankAccount = getBankAccount(100);
    const throwError = () => {
      bankAccount.withdraw(101);
    };
    expect(throwError).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const bankAccount = getBankAccount(100);
    const foreignBankAccount = getBankAccount(25);
    const throwError = () => {
      bankAccount.transfer(101, foreignBankAccount);
    };
    expect(throwError).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring to the same account', () => {
    const bankAccount = getBankAccount(100);
    const throwError = () => {
      bankAccount.transfer(101, bankAccount);
    };
    expect(throwError).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    const bankAccount = getBankAccount(100);
    bankAccount.deposit(101);
    expect(bankAccount.getBalance()).toBe(201);
  });

  test('should withdraw money', () => {
    const bankAccount = getBankAccount(100);
    bankAccount.withdraw(99);
    expect(bankAccount.getBalance()).toBe(1);
  });

  test('should transfer money', () => {
    const bankAccount = getBankAccount(100);
    const foreignBankAccount = getBankAccount(25);
    bankAccount.transfer(99, foreignBankAccount);
    expect(foreignBankAccount.getBalance()).toBe(124);
    expect(bankAccount.getBalance()).toBe(1);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    mockRandom.mockReturnValueOnce(100).mockReturnValueOnce(1);
    const bankAccount = getBankAccount(100);
    const balance = await bankAccount.fetchBalance();
    expect(balance).toBe(100);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const expectedValue = 130;
    mockRandom.mockReturnValueOnce(expectedValue).mockReturnValueOnce(1);
    const bankAccount = getBankAccount(100);
    await bankAccount.synchronizeBalance();
    const balance = bankAccount.getBalance();
    expect(balance).toBe(expectedValue);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const expectedValue = 130;
    mockRandom.mockReturnValueOnce(expectedValue).mockReturnValueOnce(0);
    const bankAccount = getBankAccount(100);
    const throwError = async () => {
      await bankAccount.synchronizeBalance();
    };
    await expect(throwError).rejects.toThrow(SynchronizationFailedError);
  });
});
