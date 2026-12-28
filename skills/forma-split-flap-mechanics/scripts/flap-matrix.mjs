#!/usr/bin/env node
const args = process.argv.slice(2);
const getStr = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};
const cols = Number(getStr("--cols", "22"));
const rows = Number(getStr("--rows", "5"));
const raw = getStr("--text", "■ IC3 ZURICH 14:07|● SE1 SAIGON 19:30");
const lines = raw
  .split("|")
  .slice(0, rows)
  .map((l) => l.toUpperCase().slice(0, cols).padEnd(cols, " "));
while (lines.length < rows) lines.push(" ".repeat(cols));
console.log(JSON.stringify({ cols, rows, lines }, null, 2));
