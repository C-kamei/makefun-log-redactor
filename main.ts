// Fastest Log Secret Redactor — baseline (Round 0).
// Reads the single test file from the input dir, applies the three
// replacements in the brief's order, writes the result to the output dir.
// Run as: node main.ts  (Node.js 22, standard library only, no network)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const KEYS = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAILS = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARDS = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

// Redaction order is frozen by the brief: keys, then emails, then cards.
// Decoding the whole file at once (rather than chunking) keeps multi-byte
// characters intact, and writing the UTF-8 buffer back preserves CRLF and
// a missing trailing newline byte-for-byte.
function redact(text) {
  return text.replace(KEYS, '[KEY]').replace(EMAILS, '[EMAIL]').replace(CARDS, '[CARD]');
}

const names = readdirSync(INPUT_DIR).sort();
const name = names[0];
const text = readFileSync(join(INPUT_DIR, name)).toString('utf8');
writeFileSync(join(OUTPUT_DIR, name.replace(/\.in$/, '.out')), Buffer.from(redact(text), 'utf8'));
