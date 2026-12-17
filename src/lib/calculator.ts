export type CalcValue = { value: number } | { error: string };

/** null means the expression is still incomplete, such as "12+". */
export function evaluateExpression(raw: string): CalcValue | null {
  const src = raw.replace(/×/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");
  if (!src || src === "-" || /[*+/(. -]$/.test(src) || src.endsWith("-")) return null;
  let index = 0;

  function peek(): string {
    return src[index] ?? "";
  }

  function factor(): number {
    if (peek() === "+") {
      index += 1;
      return factor();
    }
    if (peek() === "-") {
      index += 1;
      return -factor();
    }
    if (peek() === "(") {
      index += 1;
      const value = expression();
      if (peek() !== ")") throw new Error("bad");
      index += 1;
      if (peek() === "%") {
        index += 1;
        return value / 100;
      }
      return value;
    }
    if (!/[0-9.]/.test(peek())) throw new Error("bad");
    const start = index;
    while (index < src.length && /[0-9.]/.test(src[index])) index += 1;
    const text = src.slice(start, index);
    if ((text.match(/\./g) ?? []).length > 1) throw new Error("bad");
    const number = Number(text);
    if (!Number.isFinite(number)) throw new Error("bad");
    if (peek() === "%") {
      index += 1;
      return number / 100;
    }
    return number;
  }

  function term(): number {
    let value = factor();
    while (peek() === "*" || peek() === "/") {
      const op = peek();
      index += 1;
      const right = factor();
      if (op === "/" && right === 0) throw new Error("zero");
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }

  function expression(): number {
    let value = term();
    while (peek() === "+" || peek() === "-") {
      const op = peek();
      index += 1;
      const right = term();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }

  try {
    const value = expression();
    if (index !== src.length || !Number.isFinite(value)) return { error: "Cannot calculate that" };
    return { value };
  } catch (error) {
    return { error: error instanceof Error && error.message === "zero" ? "Cannot divide by zero" : "Cannot calculate that" };
  }
}

/** Maps a keyboard key to a calculator key. null means the key is not for the calculator. */
export function keyToToken(key: string): string | null {
  if (key === "Enter" || key === "=") return "=";
  if (key === "Backspace" || key === "Delete") return "⌫";
  if (key === "c" || key === "C") return "C";
  if (key === "Escape") return "close";
  if (key === "*") return "×";
  if (key === "/") return "÷";
  if (key === "-") return "−";
  if (key === "," || key === ".") return ".";
  if ("0123456789+%()".includes(key)) return key;
  return null;
}

export function formatCalc(value: number): string {
  if (!Number.isFinite(value)) return "Error";
  const rounded = Math.round((value + Number.EPSILON) * 1e8) / 1e8;
  return Object.is(rounded, -0) ? "0" : String(rounded);
}
