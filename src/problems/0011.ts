import { getAsArray } from '../input';
import { success, end } from '../utils/logger';

export default (): void => {
  const input = getAsArray('0011.txt').map((o): number[] =>
    o.split(' ').map(Number)
  );

  const range = [1, 2, 3];
  let maxSum = 0;

  for (let i = 0; i < input.length; i++) {
    const row = input[i];
    if (!row) {
      continue;
    }

    for (let y = 0; y < row.length; y++) {
      const origin = row[y] ?? 0;

      const allSum = [
        range.reduce(
          (acc, curr): number => acc * getNum(i, y - curr, input),
          origin
        ),
        range.reduce(
          (acc, curr): number => acc * getNum(i, y + curr, input),
          origin
        ),
        range.reduce(
          (acc, curr): number => acc * getNum(i - curr, y, input),
          origin
        ),
        range.reduce(
          (acc, curr): number => acc * getNum(i + curr, y, input),
          origin
        ),
        range.reduce(
          (acc, curr): number => acc * getNum(i + curr, y - curr, input),
          origin
        ),
        range.reduce(
          (acc, curr): number => acc * getNum(i - curr, y - curr, input),
          origin
        ),
        range.reduce(
          (acc, curr): number => acc * getNum(i + curr, y + curr, input),
          origin
        ),
        range.reduce(
          (acc, curr): number => acc * getNum(i - curr, y + curr, input),
          origin
        )
      ];

      const [sum = 0] = allSum.sort((a, b) => b - a);
      if (sum > maxSum) {
        maxSum = sum;
      }
    }
  }

  success(`Answer: ${maxSum}`);
  end();
};

const getNum = (i: number, y: number, input: number[][]): number => {
  const row = input[i];
  if (!row) {
    return 0;
  }

  return row[y] ?? 0;
};
