import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("index.html has the title 10xAgents demo", () => {
  assert.equal(html.match(/<title>([^<]*)<\/title>/)?.[1], "10xAgents demo");
});

test("index.html has a heading that matches the title", () => {
  assert.equal(html.match(/<h1>([^<]*)<\/h1>/)?.[1], "10xAgents demo");
});
