import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseHistory, generateTSX, languages } from "./history.mjs";

const sha = "a".repeat(40);
const fixture = "# History\n\n## S01 | C01\n### ko\n#### 제목\n한국어 1\n### en\n#### Title\nEnglish 1\n### ja\n#### 題名\n日本語 1\n## Evidence\n- C01 https://github.com/hslcrb/hifive-himedia-sangse/commit/" + sha + "\n";
test("strict three-language grammar and shared evidence", () => {
  const doc = parseHistory(fixture);
  assert.equal(doc.sections.length, 1);
  assert.equal(doc.evidence.size, 1);
  assert.equal(doc.sections[0].numericReviewRequired, false);
  assert.deepEqual(Object.keys(doc.sections[0].text), languages);
});
test("reject missing translation, unknown evidence, duplicate language or evidence", () => {
  for (const invalid of [
    fixture.replace("### ja\n#### 題名\n日本語 1\n", ""),
    fixture.replace("S01 | C01", "S01 | C02"),
    fixture.replace("### en", "### ko"),
    fixture + "- C01 https://github.com/hslcrb/hifive-himedia-sangse/commit/" + sha + "\n",
    fixture.replace("#### Title", "#### "),
    fixture.replace("English 1", "[TODO]")
  ]) assert.throws(() => parseHistory(invalid));
});
test("reject raw markup and unsafe links; escape content through literal JSX expressions", () => {
  assert.throws(() => parseHistory(fixture.replace("English 1", "<script>alert(1)</script>")));
  assert.throws(() => parseHistory(fixture.replace("https://github.com/", "https://example.com/")));
  const tsx = generateTSX(parseHistory(fixture.replace("English 1", 'Text 1 & "quotes" {not code}')));
  assert.ok(tsx.includes('{"Text 1 & \\"quotes\\" {not code}"}'));
});
test("source change regenerates TSX without hand-written translations in component", () => {
  const first = generateTSX(parseHistory(fixture));
  const second = generateTSX(parseHistory(fixture.replace("English 1", "Updated English 1")));
  assert.notEqual(first, second);
  assert.ok(second.includes("Updated English 1") && second.includes("한국어 1") && second.includes("日本語 1"));
  assert.throws(() => parseHistory(fixture.replace("English 1", "English 2")), /Numeric parity mismatch/);
});
test("actual Markdown has every original commit evidence, all languages, and generated routes", () => {
  const doc = parseHistory(readFileSync(new URL("../devlog/integrated-history.md", import.meta.url), "utf8"));
  assert.equal(doc.sections.length, 9);
  assert.equal(doc.evidence.size, 37);
  for (let i = 1; i <= 22; i++) assert.ok(doc.evidence.has("C" + String(i).padStart(2,"0")));
  const tsx = generateTSX(doc);
  for (const lang of languages) assert.ok(tsx.includes('lang={"' + lang + '"}'));
});

test("history source and generated TSX must contain no U+2014", () => {
  const source = readFileSync(new URL("../devlog/integrated-history.md", import.meta.url), "utf8");
  assert.doesNotMatch(source, /\u2014/);
  const tsx = generateTSX(parseHistory(source));
  assert.doesNotMatch(tsx, /\u2014|&mdash;|&#(?:0*8212|x0*2014);/i);
  assert.throws(() => parseHistory(fixture.replace("Title", "Title \u2014 detail")), /Forbidden U\+2014/);
});
