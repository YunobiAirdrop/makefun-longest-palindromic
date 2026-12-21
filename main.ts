// Longest palindromic substring length, one answer per input line.
//
// I/O convention (from the competition rules): the grader places the test
// case in /input/<id>.in (the only file in /input) and reads the answers
// from /output/<id>.out with the same <id>. Standard input is closed and
// standard output is ignored, so this program works purely on those files.
// The kit's local grader (process driver) mounts nothing and instead passes
// the directories as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR, so those are
// read first and /input, /output are the fallback, as the kit instructs.
//
// Input guarantees: printable ASCII (codes 32-126), every line ends with LF
// (the last one too), at most 5,000 characters per line, at most 20,000
// lines and 1,000,000 bytes per test. An empty line is a real line whose
// answer is 0; the empty piece after the final LF is not a line. Characters
// are compared exactly as written: case matters, spaces and punctuation are
// ordinary characters.
//
// Algorithm: Manacher's algorithm, linear time per line, in its two-array
// form (odd radii d1, even radii d2) over the raw file bytes. This form
// needs no sentinel or separator characters, which matters here because
// lines may legitimately contain ^, # and $ — the classic marker-based
// Manacher would misread those. Working on bytes also avoids any decoding
// step: one printable ASCII character is exactly one byte.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Longest palindromic substring length of buf[start..end) (end exclusive).
// d1/d2 are scratch radius arrays reused across lines; each must be at
// least as long as the longest line.
function longestPalindrome(
  buf: Buffer,
  start: number,
  end: number,
  d1: Int32Array,
  d2: Int32Array,
): number {
  const n = end - start;
  if (n === 0) return 0;
  let best = 1;

  // Odd-length palindromes: d1[i] = radius count, palindrome length 2*d1[i]-1
  // centred at i.
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // The whole line is already an odd palindrome; nothing can beat it.
  // (Common in the tests: repeated-character and whole-line palindromes.)
  if (best === n) return best;

  // Even-length palindromes: d2[i] = radius, palindrome length 2*d2[i]
  // centred between i-1 and i.
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  if (names.length === 0) {
    throw new Error(`no .in file found in ${inputDir}`);
  }
  const inName = names[0];
  const id = inName.slice(0, -".in".length);
  const buf = readFileSync(`${inputDir}/${inName}`);

  // First pass: find the longest line so the scratch arrays are sized once.
  // Lines are split at LF (10); every line ends with LF, so a trailing
  // empty piece after the last LF is not a line.
  let maxLine = 0;
  let lineStart = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) {
      const len = i - lineStart;
      if (len > maxLine) maxLine = len;
      lineStart = i + 1;
    }
  }
  // Tolerate a final line without LF, should one ever appear.
  const hasTail = lineStart < buf.length;
  if (hasTail && buf.length - lineStart > maxLine) {
    maxLine = buf.length - lineStart;
  }

  const d1 = new Int32Array(maxLine);
  const d2 = new Int32Array(maxLine);

  const answers: string[] = [];
  lineStart = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) {
      answers.push(String(longestPalindrome(buf, lineStart, i, d1, d2)));
      lineStart = i + 1;
    }
  }
  if (hasTail) {
    answers.push(
      String(longestPalindrome(buf, lineStart, buf.length, d1, d2)),
    );
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    `${outputDir}/${id}.out`,
    answers.length === 0 ? "" : answers.join("\n") + "\n",
  );
}

main();
