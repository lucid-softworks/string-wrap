import { describe, expect, it } from "vitest";

import { wrap } from "../src/index.js";

describe("wrap", () => {
  it("wraps at word boundaries and normalizes whitespace", () => {
    expect(wrap("one  two three", 7)).toEqual(["one two", "three"]);
    expect(wrap("longword a", 3)).toEqual(["longword", "a"]);
  });
  it("handles blank input", () => expect(wrap("  ", 4)).toEqual([]));
  it.each([0, -1, 1.5])("rejects invalid width %s", (width) => {
    expect(() => wrap("text", width)).toThrow(RangeError);
  });
});
