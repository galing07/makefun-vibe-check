// Nobody touches handleData2.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'Our codebase has three utils folders, two of them named final, and a function called handleData2 that everyone is afraid to delete because nobody knows what it handles.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
