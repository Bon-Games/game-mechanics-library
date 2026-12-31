import { strict as assert } from "node:assert";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const requireFromSvgo = createRequire(require.resolve("svgo"));
const { parse, stringify } = requireFromSvgo("css-what");
const requireFromCssSelect = createRequire(requireFromSvgo.resolve("css-select"));
const { textContent } = requireFromCssSelect("domutils");
const { Element, Text } = requireFromCssSelect("domhandler");
const requireFromReact = createRequire(require.resolve("@astrojs/react"));
const frontmatterUrl = requireFromReact.resolve("@astrojs/internal-helpers/frontmatter");

test("SVGO's selector dependency preserves ordinary compound selectors", () => {
  const selector = "svg > g:not(.hidden) > rect.target";
  assert.deepEqual(parse(stringify(parse(selector))), parse(selector));
});

test("SVGO's DOM dependency extracts text from nested SVG groups", () => {
  const node = new Element("g", {}, [
    new Text("outer "),
    new Element("g", {}, [new Text("inner")]),
  ]);
  assert.equal(textContent(node), "outer inner");
});

test("SVG optimization preserves styled geometry with the patched dependencies", async () => {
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

test("the React integration's frontmatter helper preserves ordinary YAML", async () => {
  const { parseFrontmatter } = await import(frontmatterUrl);
  const result = parseFrontmatter('---\ntitle: Detection Meter\nreviewed: true\nexamples:\n  - Dishonored\n---\nDefinition body.\n');
  assert.deepEqual(result.frontmatter, {
    title: "Detection Meter", reviewed: true, examples: ["Dishonored"],
  });
  assert.match(result.content, /Definition body\./);
});
