# First to Pass: Longest Palindromic Substring

![bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/YunobiAirdrop/makefun-longest-palindromic/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/YunobiAirdrop/makefun-longest-palindromic/reward.svg)

Entry for the [First to Pass: Longest Palindromic Substring](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) bounty on make.fun: for each input line, write the length of its longest palindromic substring.

## How it works

`main.ts` (Node 22, erasable TypeScript, built-in modules only) reads the single `/input/<id>.in` file the grader provides (falling back to `MAKEFUN_INPUT_DIR` for the kit's local grader) and writes one integer per line to `/output/<id>.out`.

Each line is solved with Manacher's algorithm in its two-array form — odd radii and even radii — running in linear time over the raw file bytes. This form needs no sentinel or separator characters, which matters because lines may legitimately contain `^`, `#` and `$`. Characters are compared exactly as written: case matters, and spaces and punctuation are ordinary characters. An empty line answers 0, and the empty piece after the final LF is not treated as a line.

Scratch radius arrays are sized once to the longest line and reused for every line, so a worst-case test (20,000 lines, 1 MB, lines up to 5,000 characters) runs in a small fraction of the 3–5 second caps.

## Verification

- Both public examples from the kit match byte for byte.
- 12,000 random short strings over small alphabets (including spaces, symbols and mixed case) agree with a brute-force oracle.
- Worst-case timing locally: 200 lines × 5,000 identical characters, alternating characters, and random printable ASCII each finish in about 0.2 s including Node start.
