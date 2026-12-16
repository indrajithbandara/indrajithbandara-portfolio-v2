// Validates generated feeds in a directory (default: public/, or pass dist).
// Exits non-zero when a mandatory feed is malformed — CI fails the build.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { checkXmlWellFormed, SITE } from "./lib.mjs";

const dir = process.argv[2] || "public";
const errors = [];
const mandatory = ["rss.xml", "atom.xml", "feed.json", "feeds/index.html", "feeds/feeds-manifest.json"];

for (const rel of mandatory) {
  if (!existsSync(join(dir, rel))) errors.push(`Missing mandatory feed: ${rel}`);
}

function read(rel) {
  return existsSync(join(dir, rel)) ? readFileSync(join(dir, rel), "utf8") : null;
}

const rss = read("rss.xml");
if (rss) {
  errors.push(...checkXmlWellFormed(rss).map((e) => `rss.xml: ${e}`));
  if (!/<rss version="2\.0"/.test(rss)) errors.push("rss.xml: not RSS 2.0");
  for (const tag of ["<channel>", "<title>", "<link>", "<description>", "<lastBuildDate>"]) {
    if (!rss.includes(tag)) errors.push(`rss.xml: missing ${tag}`);
  }
  const guids = [...rss.matchAll(/<guid[^>]*>([^<]+)<\/guid>/g)].map((m) => m[1]);
  if (new Set(guids).size !== guids.length) errors.push("rss.xml: duplicate GUIDs");
  for (const m of rss.matchAll(/<pubDate>([^<]+)<\/pubDate>/g)) {
    if (Number.isNaN(Date.parse(m[1]))) errors.push(`rss.xml: unparseable pubDate ${m[1]}`);
  }
  if (/<script|javascript:/i.test(rss)) errors.push("rss.xml: unsafe markup present");
}

const atom = read("atom.xml");
if (atom) {
  errors.push(...checkXmlWellFormed(atom).map((e) => `atom.xml: ${e}`));
  if (!atom.includes('xmlns="http://www.w3.org/2005/Atom"')) errors.push("atom.xml: missing Atom namespace");
  for (const tag of ["<feed", "<title>", "<id>", "<updated>"]) {
    if (!atom.includes(tag)) errors.push(`atom.xml: missing ${tag}`);
  }
  const ids = [...atom.matchAll(/<entry>[\s\S]*?<id>([^<]+)<\/id>/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) errors.push("atom.xml: duplicate entry ids");
}

const jsonRaw = read("feed.json");
if (jsonRaw) {
  try {
    const feed = JSON.parse(jsonRaw);
    if (feed.version !== "https://jsonfeed.org/version/1.1") errors.push("feed.json: not JSON Feed 1.1");
    if (!feed.title || !feed.feed_url || !Array.isArray(feed.items)) errors.push("feed.json: missing title/feed_url/items");
    const ids = (feed.items || []).map((i) => i.id);
    if (new Set(ids).size !== ids.length) errors.push("feed.json: duplicate item ids");
    for (const item of feed.items || []) {
      if (!item.id || !item.url || !item.title) errors.push(`feed.json: item missing id/url/title (${item.id || "?"})`);
      if (item.date_published && Number.isNaN(Date.parse(item.date_published))) errors.push(`feed.json: bad date_published for ${item.id}`);
      if (item.url && !item.url.startsWith("https://")) errors.push(`feed.json: non-HTTPS url for ${item.id}`);
    }
  } catch (e) {
    errors.push(`feed.json: invalid JSON (${e.message})`);
  }
}

// Every feed in the manifest must exist, be well-formed XML (if XML), and
// use canonical HTTPS self URLs.
const manifestRaw = read("feeds/feeds-manifest.json");
if (manifestRaw) {
  const manifest = JSON.parse(manifestRaw);
  for (const f of manifest.feeds) {
    const rel = f.path.replace(/^\//, "");
    const content = read(rel);
    if (content === null) { errors.push(`Manifest feed missing on disk: ${f.path}`); continue; }
    if (rel.endsWith(".xml")) errors.push(...checkXmlWellFormed(content).map((e) => `${rel}: ${e}`));
    if ((rel.endsWith(".xml") || rel.endsWith(".json")) && !content.includes(SITE.url + f.path)) {
      errors.push(`${rel}: canonical self URL ${SITE.url + f.path} not found`);
    }
  }
}

// Autodiscovery must be present in the built/source index.html when available.
for (const candidate of [join(dir, "index.html"), "index.html"]) {
  if (existsSync(candidate)) {
    const html = readFileSync(candidate, "utf8");
    for (const type of ["application/rss+xml", "application/atom+xml", "application/feed+json"]) {
      if (!html.includes(type)) errors.push(`${candidate}: missing autodiscovery for ${type}`);
    }
    break;
  }
}

if (errors.length) {
  console.error(`Feed validation FAILED (${errors.length} problem(s)):`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log(`Feed validation passed for ${dir}/ (RSS 2.0, Atom 1.0, JSON Feed 1.1, manifest, autodiscovery).`);
