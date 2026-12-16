import { test } from "node:test";
import assert from "node:assert/strict";
import {
  escapeXml, sanitizeHtml, rfc822, rfc3339, eligibleEntries,
  buildRss, buildAtom, buildJsonFeed, checkXmlWellFormed,
} from "./lib.mjs";

const base = {
  id: "https://indrajithbandara.github.io/#project-x",
  title: "Project X & <Friends>",
  url: "/#projects",
  summary: "සිංහල සාරාංශය · தமிழ் சுருக்கம் · English summary",
  categories: ["projects", "technology"],
  language: "en",
  author: "Indrajith Bandara",
  datePublished: "2026-07-03T00:00:00Z",
  status: "published",
  visibility: "public",
};

test("escapeXml escapes all five entities", () => {
  assert.equal(escapeXml(`a & b <c> "d" 'e'`), "a &amp; b &lt;c&gt; &quot;d&quot; &apos;e&apos;");
});

test("sanitizeHtml removes scripts, handlers and javascript: URLs", () => {
  const dirty = `<p onclick="x()">hi</p><script>alert(1)</script><a href="javascript:alert(1)">x</a><iframe src="https://evil.example"></iframe>`;
  const clean = sanitizeHtml(dirty);
  assert.ok(!/script|onclick|javascript:|iframe/i.test(clean));
  assert.ok(clean.includes("hi"));
});

test("date formatting: RFC 822 and RFC 3339", () => {
  assert.equal(rfc822("2026-07-03T00:00:00Z"), "Fri, 03 Jul 2026 00:00:00 GMT");
  assert.equal(rfc3339("2026-07-03T00:00:00.000Z"), "2026-07-03T00:00:00Z");
});

test("eligibleEntries excludes drafts/private, dedupes, sorts newest first", () => {
  const entries = eligibleEntries([
    base,
    { ...base }, // duplicate id
    { ...base, id: "draft", status: "draft" },
    { ...base, id: "private", visibility: "private" },
    { ...base, id: "newer", datePublished: "2026-08-01T00:00:00Z" },
    { ...base, id: "bad-date", datePublished: "not-a-date" },
  ]);
  assert.deepEqual(entries.map((e) => e.id), ["newer", base.id]);
});

test("RSS 2.0: structure, escaping, Unicode, stable GUID", () => {
  const rss = buildRss({ title: "T", description: "D", selfPath: "/rss.xml", entries: [base] });
  assert.deepEqual(checkXmlWellFormed(rss), []);
  assert.ok(rss.includes('<rss version="2.0"'));
  assert.ok(rss.includes("Project X &amp; &lt;Friends&gt;"));
  assert.ok(rss.includes("සිංහල") && rss.includes("தமிழ்"));
  assert.ok(rss.includes(`<guid isPermaLink="false">${base.id}</guid>`));
  assert.ok(rss.includes("<pubDate>Fri, 03 Jul 2026 00:00:00 GMT</pubDate>"));
});

test("Atom 1.0: namespace, id, published/updated", () => {
  const atom = buildAtom({ title: "T", selfPath: "/atom.xml", entries: [base] });
  assert.deepEqual(checkXmlWellFormed(atom), []);
  assert.ok(atom.includes('xmlns="http://www.w3.org/2005/Atom"'));
  assert.ok(atom.includes(`<id>${base.id}</id>`));
  assert.ok(atom.includes("<published>2026-07-03T00:00:00Z</published>"));
});

test("JSON Feed 1.1: version, items, academic extension only when present", () => {
  const plain = JSON.parse(buildJsonFeed({ title: "T", selfPath: "/feed.json", entries: [base] }));
  assert.equal(plain.version, "https://jsonfeed.org/version/1.1");
  assert.equal(plain.items.length, 1);
  assert.equal(plain.items[0]._academic, undefined);
  const withDoi = JSON.parse(buildJsonFeed({
    title: "T", selfPath: "/feed.json",
    entries: [{ ...base, doi: "10.5281/zenodo.1234567", type: "preprint" }],
  }));
  assert.equal(withDoi.items[0]._academic.doi, "10.5281/zenodo.1234567");
});

test("empty category produces valid empty feeds", () => {
  const rss = buildRss({ title: "T", description: "D", selfPath: "/feeds/blog.xml", entries: [] });
  assert.deepEqual(checkXmlWellFormed(rss), []);
  const json = JSON.parse(buildJsonFeed({ title: "T", selfPath: "/feed.json", entries: [] }));
  assert.deepEqual(json.items, []);
});

test("checkXmlWellFormed catches mismatched tags", () => {
  assert.ok(checkXmlWellFormed("<a><b></a></b>").length > 0);
  assert.deepEqual(checkXmlWellFormed('<a b="c"><d/></a>'), []);
});

test("deterministic output: same input, same bytes", () => {
  const a = buildRss({ title: "T", description: "D", selfPath: "/rss.xml", entries: [base] });
  const b = buildRss({ title: "T", description: "D", selfPath: "/rss.xml", entries: [base] });
  assert.equal(a, b);
});
