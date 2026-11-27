import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { business } from '../content/business.ts';

function collectFiles(dir: string, exts: string[]): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      out.push(...collectFiles(full, exts));
    } else if (exts.some(ext => full.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const FORBIDDEN_PATTERNS = [
  /\bbook now\b/i,
  /\breserve\b/i,
  /\bsecure your date\b/i,
  /\bconfirmed booking\b/i,
];

test('source pages, components and content never use forbidden booking wording for enquiries', () => {
  const files = [
    ...collectFiles('app', ['.ts', '.tsx']),
    ...collectFiles('components', ['.ts', '.tsx']),
    ...collectFiles('content', ['.ts', '.tsx']),
  ];
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    for (const pattern of FORBIDDEN_PATTERNS) {
      assert.ok(!pattern.test(text), `${file}: matched forbidden wording ${pattern}`);
    }
  }
});

test('estimate and availability disclaimers are present in business content', () => {
  assert.match(business.estimateDisclaimer, /indicative estimate, not a quote/i);
  assert.match(business.availabilityDisclaimer, /last update; we confirm by reply/i);
});
