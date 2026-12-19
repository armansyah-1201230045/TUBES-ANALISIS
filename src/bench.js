// Jalankan: node bench.js  -> menghasilkan results.json
const { performance } = require("perf_hooks"); globalThis.performance = performance;
const A = require("./algorithms.js"), D = require("./data.js");
const sizes = [100, 1000, 5000, 10000, 50000, 100000], REP = 3, res = [];
const med = (x) => x.slice().sort((a, b) => a - b)[Math.floor(x.length / 2)];
for (const n of sizes) {
  const base = A.makeSample(D, n), ti = [], tm = [];
  A.mergeSortRecursive(base.slice()); A.insertionSortIterative(base.slice().slice(0, 500)); // warm-up JIT
  for (let r = 0; r < REP; r++) {
    ti.push(A.timeIt(A.insertionSortIterative, base.slice()));
    tm.push(A.timeIt(A.mergeSortRecursive, base.slice()));
  }
  res.push({ n, insertion_ms: med(ti), merge_ms: med(tm) });
  console.log(n, med(ti).toFixed(3), med(tm).toFixed(3));
}
require("fs").writeFileSync("results.json", JSON.stringify(res, null, 2));
