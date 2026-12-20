import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  danger,
  end,
  highlight,
  logPerformance,
  primary,
  success
} from './logger';

describe('logger utilities', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('should log styled messages for each log level', () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);

    success('ok');
    highlight(42);
    danger('error');
    primary('info');
    end();

    expect(logSpy).toHaveBeenCalledTimes(5);
    expect(logSpy).toHaveBeenNthCalledWith(1, expect.stringContaining('ok'));
    expect(logSpy).toHaveBeenNthCalledWith(2, expect.stringContaining('42'));
    expect(logSpy).toHaveBeenNthCalledWith(3, expect.stringContaining('error'));
    expect(logSpy).toHaveBeenNthCalledWith(4, expect.stringContaining('info'));
    expect(logSpy).toHaveBeenNthCalledWith(
      5,
      expect.stringContaining('Program finished!')
    );
  });

  test('should log elapsed execution time in seconds', () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);

    logPerformance(2500, 1000);

    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining('Time to execute (in seconds): 1.50')
    );
  });
});
