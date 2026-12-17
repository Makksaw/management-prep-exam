import { numbersMatch, parseLocalizedNumber, roundTo } from "./numbers";

describe("parseLocalizedNumber", () => {
  it("accepts a point or a comma as the decimal mark", () => {
    expect(parseLocalizedNumber("1.93", 2)).toBeCloseTo(1.93);
    expect(parseLocalizedNumber("1,93", 2)).toBeCloseTo(1.93);
    expect(parseLocalizedNumber("112.5", 1)).toBeCloseTo(112.5);
    expect(parseLocalizedNumber("112,5", 1)).toBeCloseTo(112.5);
  });

  it("ignores thousands separators in both conventions", () => {
    expect(parseLocalizedNumber("1,930.50", 2)).toBeCloseTo(1930.5);
    expect(parseLocalizedNumber("1.930,50", 2)).toBeCloseTo(1930.5);
    expect(parseLocalizedNumber("4,050", 0)).toBe(4050);
    expect(parseLocalizedNumber("4.050", 0)).toBe(4050);
    expect(parseLocalizedNumber("10.000", 0)).toBe(10000);
    expect(parseLocalizedNumber("10,000", 2)).toBe(10000);
    expect(parseLocalizedNumber("16.900", 0)).toBe(16900);
  });

  it("keeps a real decimal when three digits are not a thousands group", () => {
    expect(parseLocalizedNumber("1.875", 2)).toBeCloseTo(1.875);
  });

  it("rejects empty and non-numeric text", () => {
    expect(parseLocalizedNumber("", 2)).toBeNull();
    expect(parseLocalizedNumber("abc", 2)).toBeNull();
  });
});

describe("numbersMatch", () => {
  it("compares after the requested rounding", () => {
    expect(numbersMatch(1.92857, 1.93, 2)).toBe(true);
    expect(numbersMatch(131.25, 131.3, 1)).toBe(true);
    expect(roundTo((105000 / 80000) * 100, 1)).toBe(131.3);
    expect(numbersMatch(1.92, 1.93, 2)).toBe(false);
  });
});
