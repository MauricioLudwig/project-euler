import { describe, expect, test } from 'vitest';
import {
  arraySum,
  getPrimeFactorization,
  isPalindrome,
  isPrimeNumber,
  numberToArr
} from './math';

describe('numberToArr tests', () => {
  test('should split number into an array of digits (multi-digits)', () => {
    const arr = numberToArr(100);
    expect(arr).toEqual([1, 0, 0]);
  });

  test('should split number into an array of digits (single-digit)', () => {
    const arr = numberToArr(5);
    expect(arr).toEqual([5]);
  });
});

describe('isPrimeNumber tests', () => {
  test('should return true for prime numbers given prior primes', () => {
    expect(isPrimeNumber(7, [2, 3, 5])).toBe(true);
    expect(isPrimeNumber(29, [2, 3, 5, 7, 11, 13, 17, 19, 23])).toBe(true);
  });

  test('should return false for composite numbers', () => {
    expect(isPrimeNumber(9, [2, 3, 5])).toBe(false);
    expect(isPrimeNumber(49, [2, 3, 5, 7])).toBe(false);
  });
});

describe('isPalindrome tests', () => {
  test('should detect palindromic numbers', () => {
    expect(isPalindrome(9009)).toBe(true);
    expect(isPalindrome(7)).toBe(true);
    expect(isPalindrome(1234)).toBe(false);
  });
});

describe('arraySum tests', () => {
  test('should sum all numbers in an array', () => {
    expect(arraySum([1, 2, 3, 4])).toBe(10);
    expect(arraySum([])).toBe(0);
  });
});

describe('getPrimeFactorization tests', () => {
  test('should return prime factors with multiplicity', () => {
    expect(getPrimeFactorization(12)).toEqual([2, 2, 3]);
    expect(getPrimeFactorization(13)).toEqual([13]);
    expect(getPrimeFactorization(644)).toEqual([2, 2, 7, 23]);
  });
});
