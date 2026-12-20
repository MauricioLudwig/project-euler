import { describe, expect, test } from 'vitest';
import { getAsArray, getAsSingleLine } from './index';

describe('input file helpers', () => {
  test('should read a puzzle input file as a single string', () => {
    const content = getAsSingleLine('0018.txt');

    expect(content).toContain('75');
    expect(content.length).toBeGreaterThan(0);
  });

  test('should read a puzzle input file as an array of lines without carriage returns', () => {
    const lines = getAsArray('0018.txt');

    expect(lines).toHaveLength(15);
    expect(lines[0]).toBe('75');
    expect(lines.every((line) => !line.includes('\r'))).toBe(true);
  });
});
