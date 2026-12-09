import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const PAGE_TITLE = '10xAgents demo';
const readPage = () => readFile(new URL('../index.html', import.meta.url), 'utf8');

test('index.html has the title "10xAgents demo"', async () => {
  const titles = [...(await readPage()).matchAll(/<title>([^<]*)<\/title>/gi)];
  assert.equal(titles.length, 1, 'expected exactly one <title>');
  assert.equal(titles[0][1].trim(), PAGE_TITLE);
});

test('index.html has the heading "10xAgents demo"', async () => {
  const heading = (await readPage()).match(/<h1[^>]*>([^<]*)<\/h1>/i);
  assert.ok(heading, 'expected an <h1>');
  assert.equal(heading[1].trim(), PAGE_TITLE);
});
