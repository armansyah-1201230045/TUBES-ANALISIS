// Algoritma pengurutan implementasi sendiri (tanpa Array.sort / library).

// ITERATIF: Insertion Sort -> O(n^2)
function insertionSortIterative(a) {
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
    a[j + 1] = key;
  }
  return a;
}

// REKURSIF: Merge Sort (top-down) -> O(n log n)
function mergeSortRecursive(a) {
  const tmp = new Array(a.length);
  function rec(l, r) {
    if (l >= r) return;
    const m = (l + r) >> 1;
    rec(l, m);
    rec(m + 1, r);
    let i = l, j = m + 1, k = l;
    while (i <= m && j <= r) tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (k = l; k <= r; k++) a[k] = tmp[k];
  }
  rec(0, a.length - 1);
  return a;
}

// Data uji: sampling tanpa pengembalian (n <= ukuran dataset), bootstrap (n > ukuran dataset). Seed tetap.
function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function makeSample(data, n, seed = 42) {
  const r = rng(seed + n), out = new Array(n);
  if (n <= data.length) {
    const idx = data.map((_, i) => i);
    for (let i = 0; i < n; i++) {
      const j = i + Math.floor(r() * (idx.length - i));
      [idx[i], idx[j]] = [idx[j], idx[i]];
      out[i] = data[idx[i]];
    }
  } else {
    for (let i = 0; i < n; i++) out[i] = data[Math.floor(r() * data.length)];
  }
  return out;
}
function timeIt(fn, arr) { // hanya mengukur eksekusi algoritma
  const t0 = performance.now(); fn(arr); return performance.now() - t0;
}
const Algo = { insertionSortIterative, mergeSortRecursive, makeSample, timeIt };
if (typeof module !== "undefined") module.exports = Algo;
