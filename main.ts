import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'fs';

// Deterministic BotArena bidding strategy.
//
// Note on how it chooses a bid: the lowest valid bid wins a sealed-bid
// duel, so whenever a valid bid exists this strategy bids the minimum
// valid amount, one point above the bot's cost of 3 points per capacity
// unit (3 * size + 1). A bid exists exactly when that amount does not
// exceed the order's price ceiling and the order's size fits the
// capacity left; otherwise it passes. The choice depends only on the
// moment shown (order number, size, ceiling, capacity left, seat), so
// the same input always produces the same answer file.
const env = process.env;
const inDir = env.MAKEFUN_INPUT_DIR || '/input';
const outDir = env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find((f) => f.endsWith('.in'))!;
const text = readFileSync(inDir + '/' + name, 'utf8');

const lines = text.split('\n').filter((l) => l.trim() !== '');
// First line is the number of moments that follow.
const moments = lines.slice(1);
const answers = moments.map((line) => {
  // Only fields 1..3 are read; converting the whole row wasted work.
  const parts = line.trim().split(/\s+/);
  const size = Number(parts[1]);
  const ceiling = Number(parts[2]);
  const capacity = Number(parts[3]);
  const bid = 3 * size + 1;
  return size <= capacity && bid <= ceiling ? String(bid) : 'pass';
});

mkdirSync(outDir, { recursive: true });
writeFileSync(
  outDir + '/' + name.replace(/in$/, 'out'),
  answers.join('\n') + (answers.length ? '\n' : ''),
);
