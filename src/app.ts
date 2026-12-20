import problem from './problems/0047';
import { primary } from './utils/logger';

type ProblemRunner = () => void | Promise<void>;

const runProblem: ProblemRunner = problem;

primary('app.ts is running!');

await runProblem();

primary('app.ts finished execution!');
