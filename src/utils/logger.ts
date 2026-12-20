import { styleText } from 'node:util';

export const success = (msg: unknown): void => {
  console.log(styleText('green', String(msg)));
};

export const highlight = (msg: unknown): void => {
  console.log(styleText('yellow', String(msg)));
};

export const danger = (msg: unknown): void => {
  console.log(styleText('red', String(msg)));
};

export const primary = (msg: unknown): void => {
  console.log(styleText('blueBright', String(msg)));
};

export const end = (): void => {
  console.log(styleText('magenta', 'Program finished!'));
};

export const logPerformance = (t2: number, t1: number): void => {
  highlight(`Time to execute (in seconds): ${((t2 - t1) / 1000).toFixed(2)}`);
};
