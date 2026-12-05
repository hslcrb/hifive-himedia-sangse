// The Markdown file is the only editorial source. This deliberately small grammar
// accepts headings, plain paragraphs, and immutable evidence links; no executable MDX.
export const languages = ["ko", "en", "ja"];
const assert = (value, message) => { if (!value) throw new Error(message); };
const evidenceURL = /^https:\/\/github\.com\/hslcrb\/hifive-himedia-sangse\/(?:commit\/[a-f0-9]{40}|blob\/[a-f0-9]{40}\/[A-Za-z0-9._/-]+)$/;
export function parseHistory(source) {
  assert(!/\u2014/.test(source), "Forbidden U+2014 in history source");
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  assert(/^# \S/.test(lines.shift() || ""), "Missing document title");
  const sections = [], evidence = new Map();
  let section, locale, inEvidence = false;
  for (const line of lines) {
    if (!line.trim()) continue;
    if (line === "## Evidence") {
      assert(!inEvidence, "Duplicate evidence heading");
      inEvidence = true; continue;
    }
    if (inEvidence) {
      const m = /^- ([A-Z]\d{2}) (https:\/\/\S+)$/.exec(line);
      assert(m && evidenceURL.test(m[2]) && !m[2].includes(".."), "Invalid evidence URL: " + line);
      assert(!evidence.has(m[1]), "Duplicate evidence " + m[1]);
      evidence.set(m[1], m[2]); continue;
    }
    const start = /^## (S\d{2}) \| ([A-Z]\d{2}(?:,[A-Z]\d{2})*)$/.exec(line);
    if (start) {
      assert(!sections.some(s => s.id === start[1]), "Duplicate section " + start[1]);
      const refs = start[2].split(",");
      assert(new Set(refs).size === refs.length, "Duplicate section reference");
      section = { id: start[1], refs, text: {} };
      sections.push(section); locale = undefined; continue;
    }
    const lang = /^### (ko|en|ja)$/.exec(line);
    if (lang) {
      assert(section && !section.text[lang[1]], "Unexpected or duplicate language");
      locale = section.text[lang[1]] = { title: "", paragraphs: [] }; continue;
    }
    assert(locale, "Text outside a language section");
    assert(!/[<>]/.test(line) && !/[\u0000-\u001f]/.test(line), "Raw markup or control character not allowed");
    if (line.startsWith("#### ")) {
      assert(!locale.title && !locale.paragraphs.length, "Duplicate or misplaced heading");
      locale.title = line.slice(5).trim();
    } else {
      assert(locale.title && !/^#|^[-*] |^\x60\x60\x60/.test(line), "Unsupported Markdown block");
      assert(!/\[(?:TODO|TBD|PLACEHOLDER)\]|(?:^|\s)(?:TODO|TBD)(?:$|\s)/i.test(line), "Unfinished text");
      locale.paragraphs.push(line);
    }
  }
  assert(inEvidence && sections.length && evidence.size, "Missing sections or evidence");
  for (const s of sections) {
    for (const lang of languages) assert(s.text[lang]?.title && s.text[lang].paragraphs.length, "Missing " + lang + " in " + s.id);
    for (const id of s.refs) assert(evidence.has(id), "Unknown evidence " + id);
    const numbers = t => [...t.matchAll(/[0-9]+(?:\.[0-9]+)?/g)].map(m => m[0]).sort().join(",");
    const reference = numbers(s.text.ko.paragraphs.join(" "));
    // Match numeric tokens as well as shared immutable evidence IDs.
    s.numericTokens = Object.fromEntries(languages.map(l => [l, numbers(s.text[l].paragraphs.join(" "))]));
    s.numericReviewRequired = languages.some(l => s.numericTokens[l] !== reference);
    assert(!s.numericReviewRequired, "Numeric parity mismatch in " + s.id);
  }
  for (const id of evidence.keys()) assert(sections.some(s => s.refs.includes(id)), "Unused evidence " + id);
  return { sections, evidence };
}

const literal = v => JSON.stringify(v).replaceAll("\u2028", "\\u2028").replaceAll("\u2029", "\\u2029");
const expr = v => "{" + literal(v) + "}";
export function generateTSX(doc) {
  const ui = {
    ko: ["총체통합 개발기", "목차", "원본 근거", "최종 상세페이지", "본문으로 이동"],
    en: ["Integrated development history", "Contents", "Source evidence", "Final product study", "Skip to content"],
    ja: ["統合開発記録", "目次", "原本の根拠", "最終詳細ページ", "本文へ移動"]
  };
  const pages = languages.map(lang => {
    const u = ui[lang], prefix = lang === "ko" ? "" : "../";
    const sections = doc.sections.map(s => {
      const t = s.text[lang];
      return '<section id=' + expr(s.id) + '><h2>' + expr(t.title) + '</h2>' +
        t.paragraphs.map(p => '<p>' + expr(p) + '</p>').join("") +
        '<ul class="evidence" aria-label=' + expr(u[2]) + '>' +
        s.refs.map(id => '<li><a href=' + expr(doc.evidence.get(id)) + '>' + expr(id) + '</a></li>').join("") + '</ul></section>';
    }).join("\n");
    const nav = languages.map(l => '<a lang=' + expr(l) + ' href=' + expr(prefix + (l === "ko" ? "./" : l + "/")) + (l === lang ? ' aria-current="page"' : "") + '>' + expr(l.toUpperCase()) + '</a>').join("");
    return '<html lang=' + expr(lang) + '><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="robots" content="noindex"/><title>' + expr("Hetras · " + u[0]) + '</title><link rel="stylesheet" href=' + expr(prefix + "../css/fonts.css") + '/><link rel="stylesheet" href=' + expr(prefix + "history.css") + '/></head><body><a class="skip" href="#main">' + expr(u[4]) + '</a><header><span class="wordmark">hetras.</span><nav aria-label="Language">' + nav + '</nav></header><main id="main" tabIndex="-1"><div class="intro"><p class="eyebrow">DESIGN STUDY · 2026</p><h1>' + expr(u[0]) + '</h1><a href=' + expr(prefix + "../") + '>' + expr(u[3]) + '</a></div><nav class="contents" aria-label=' + expr(u[1]) + '><h2>' + expr(u[1]) + '</h2><ol>' + doc.sections.map(s => '<li><a href=' + expr("#" + s.id) + '>' + expr(s.text[lang].title) + '</a></li>').join("") + '</ol></nav>' + sections + '</main><footer>Hetras · independent design study</footer></body></html>';
  });
  // All tag names and attributes are generated by this file, never by Markdown.
  return 'import { h } from "./runtime";\nexport const pages = {\n' + languages.map((l,i)=>l+": "+pages[i]).join(",\n") + '\n};\n';
}
