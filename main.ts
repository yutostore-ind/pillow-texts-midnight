// Your Pillow Texts You at Midnight — writes one funny line to
// /output/entry.txt (1 to 140 characters, ending with a period).
// Fixed bytes every run so grader runs agree.
//
// The joke: the pillow holds a lost earbud hostage against a wash
// that was due in March — a complaint only the thing you sleep on
// could send, with the date as the final beat.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Your earbud slipped inside my pillowcase again. I'm keeping it hostage until you wash me, which was due in March.";

const MAX_ENTRY_CHARS = 140;

function writeEntry(line: string): void {
  if (line.trim().length === 0 || line.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1..${MAX_ENTRY_CHARS} characters`);
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  if (!line.endsWith('.')) {
    throw new Error('entry must finish with a period');
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
  } catch {
    mkdirSync('output', { recursive: true });
    writeFileSync(join('output', 'entry.txt'), line, 'utf8');
  }
}

writeEntry(LINE);
