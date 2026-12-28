#!/usr/bin/env node
const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? Number(args[idx + 1]) : fallback;
};
const width = getArg("--width", 1440);
const columns = getArg("--columns", 12);
const gutter = getArg("--gutter", 16);
const margin = getArg("--margin", 24);
const inner = width - margin * 2;
const colWidth = Number(((inner - gutter * (columns - 1)) / columns).toFixed(2));
const dinHeight = Math.round(width * Math.SQRT2);
console.log(JSON.stringify({ width, columns, gutter, margin, colWidth, dinHeight, ratio: "1:1.414" }, null, 2));
