import fs from 'node:fs';
import path from 'node:path';

const INPUT_DIR = path.resolve(import.meta.dirname, 'files');

const getFilePath = (filePath: string): string =>
  path.resolve(INPUT_DIR, filePath);

export const getAsSingleLine = (filePath: string): string =>
  fs.readFileSync(getFilePath(filePath), 'utf8');

export const getAsArray = (filePath: string): string[] =>
  fs
    .readFileSync(getFilePath(filePath), 'utf8')
    .split('\n')
    .map((line) => line.replace('\r', ''));
