import { strict as assert } from "node:assert";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const requireFromSvgo = createRequire(require.resolve("svgo"));
const { parse, stringify } = requireFromSvgo("css-what");

test("SVGO's selector dependency handles deeply nested untrusted selectors", () => {
  const selector = ":not(".repeat(6000) + "a" + ")".repeat(6000);
  assert.equal(stringify(parse(selector)), selector);
});

test("SVG optimization preserves styled geometry with the patched selector parser", async () => {
  const esm = await import("svgo");
  const cjs = require("svgo");
  const input = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>.target {fill:red}</style><rect class="target" width="10" height="10"/></svg>';
  for (const { optimize } of [esm, cjs]) {
    const result = optimize(input);
    assert.match(result.data, /fill(?:="|:)(?:red|#f00)(?:"|;)/);
    assert.match(result.data, /<(?:path|rect)\b/);
    assert.doesNotMatch(result.data, /<style|class=/);
  }
});
