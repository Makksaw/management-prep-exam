/** Parse exam numbers: 1.93 and 1,93, and thousands separators in either style. */
export function parseLocalizedNumber(raw: string, decimals = 2): number | null {
  if (raw == null) return null;
  let s = String(raw)
    .trim()
    .replace(/[\s\u00a0\u202f]/g, "")
    .replace(/€/g, "");
  if (!s || s === "-" || s === "+" || s === "." || s === ",") return null;

  let sign = 1;
  if (s[0] === "-") {
    sign = -1;
    s = s.slice(1);
  } else if (s[0] === "+") {
    s = s.slice(1);
  }
  if (!/^[\d.,]+$/.test(s)) return null;

  const dots = (s.match(/\./g) || []).length;
  const commas = (s.match(/,/g) || []).length;

  if (dots > 0 && commas > 0) {
    if (s.lastIndexOf(",") > s.lastIndexOf(".")) {
      s = s.replace(/\./g, "").replace(",", ".");
    } else {
      s = s.replace(/,/g, "");
    }
  } else if (commas === 1 && dots === 0) {
    const [a, b] = s.split(",");
    s = b.length === 3 && (decimals === 0 || b === "000") ? a + b : a + "." + b;
  } else if (dots === 1 && commas === 0) {
    const [a, b] = s.split(".");
    s = b.length === 3 && (decimals === 0 || b === "000") ? a + b : a + "." + b;
  } else if (commas > 1) {
    s = s.replace(/,/g, "");
  } else if (dots > 1) {
    s = s.replace(/\./g, "");
  }

  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  return sign * n;
}

export function roundTo(n: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round((n + Math.sign(n) * Number.EPSILON) * factor) / factor;
}

export function numbersMatch(actual: number, expected: number, decimals: number): boolean {
  return roundTo(actual, decimals) === roundTo(expected, decimals);
}

export function fieldDecimals(answer: number, decimals?: number): number {
  if (decimals != null) return decimals;
  return Number.isInteger(answer) ? 0 : 2;
}

export function formatNumber(n: number, decimals: number): string {
  return new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
}

export function normText(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[.]/g, "")
    .replace(/\s+/g, " ");
}

export function textAccepted(input: string, accepted: string[]): boolean {
  const n = normText(input);
  if (!n) return false;
  return accepted.some((candidate) => {
    const expected = normText(candidate);
    if (!expected) return false;
    if (n === expected) return true;
    return expected.length >= 5 && n.includes(expected);
  });
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rand: () => number, min: number, max: number): number {
  return min + Math.floor(rand() * (max - min + 1));
}

export function shuffle<T>(items: T[], rand: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    const swap = copy[i];
    copy[i] = copy[j];
    copy[j] = swap;
  }
  return copy;
}
