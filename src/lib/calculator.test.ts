import { evaluateExpression, formatCalc, keyToToken } from "./calculator";

describe("calculator", () => {
  it("divides the cash-ratio example", () => {
    const result = evaluateExpression("13000/15000");
    expect(result && "value" in result && formatCalc(result.value)).toBe("0.86666667");
  });

  it("treats percent as divide by 100", () => {
    const result = evaluateExpression("3000×13.07%");
    expect(result && "value" in result && formatCalc(result.value)).toBe("392.1");
  });

  it("waits while an expression is unfinished", () => {
    expect(evaluateExpression("12+")).toBeNull();
    expect(evaluateExpression("")).toBeNull();
  });

  it("reads digits, a comma decimal, and enter from the keyboard", () => {
    expect(keyToToken("4")).toBe("4");
    expect(keyToToken(",")).toBe(".");
    expect(keyToToken("*")).toBe("×");
    expect(keyToToken("Enter")).toBe("=");
    expect(keyToToken("c")).toBe("C");
    expect(keyToToken("a")).toBeNull();
  });

  it("rejects division by zero", () => {
    expect(evaluateExpression("8/0")).toEqual({ error: "Cannot divide by zero" });
  });
});