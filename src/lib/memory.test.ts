import { clearMemory, loadMemory, resetMemoryCache, saveMemory } from "./memory";

describe("memory", () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetMemoryCache();
  });

  it("keeps a value after a fresh read", () => {
    saveMemory("practice", { seed: 4, started: true });
    expect(loadMemory<{ seed: number }>("practice")?.seed).toBe(4);
  });

  it("drops only the key that was cleared", () => {
    saveMemory("practice", { seed: 1 });
    saveMemory("drill", { family: "roe" });
    clearMemory("practice");
    expect(loadMemory("practice")).toBeNull();
    expect(loadMemory<{ family: string }>("drill")?.family).toBe("roe");
  });
});