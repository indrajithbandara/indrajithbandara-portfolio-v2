// Generates all feeds + the /feeds/ subscription center from
// content/publications.json into public/. Run automatically by `npm run build`.
// Category/language feeds are only emitted when matching published content
// exists; empty categories are skipped (and stale files removed).
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, eligibleEntries, buildRss, buildAtom, buildJsonFeed, escapeXml, feedUpdated } from "./lib.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const outDir = process.env.FEEDS_OUT_DIR || join(root, "public");
const data = JSON.parse(readFileSync(join(root, "content", "publications.json"), "utf8"));
const entries = eligibleEntries(data.publications || []);

const CATEGORIES = ["blog", "research", "books", "projects", "technology", "transparency", "changelog"];
const LANGUAGES = ["si", "en", "ta"];

const feeds = [];
function emit(relPath, content, meta) {
  const dest = join(outDir, relPath);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, content, "utf8");
  feeds.push({ path: "/" + relPath.replace(/\\/g, "/"), ...meta });
}

emit("rss.xml", buildRss({ title: SITE.title, description: SITE.description, selfPath: "/rss.xml", entries }),
  { format: "RSS 2.0", scope: "All updates", count: entries.length, updated: feedUpdated(entries) });
emit("atom.xml", buildAtom({ title: SITE.title, selfPath: "/atom.xml", entries }),
  { format: "Atom 1.0", scope: "All updates", count: entries.length, updated: feedUpdated(entries) });
emit("feed.json", buildJsonFeed({ title: SITE.title, selfPath: "/feed.json", entries }),
  { format: "JSON Feed 1.1", scope: "All updates", count: entries.length, updated: feedUpdated(entries) });

const skipped = [];
for (const cat of CATEGORIES) {
  const subset = entries.filter((e) => (e.categories || []).includes(cat));
  const rel = join("feeds", `${cat}.xml`);
  if (!subset.length) {
    skipped.push(`/feeds/${cat}.xml (no published ${cat} content)`);
    if (existsSync(join(outDir, rel))) rmSync(join(outDir, rel));
    continue;
  }
  emit(rel, buildRss({
    title: `${SITE.title} — ${cat[0].toUpperCase() + cat.slice(1)}`,
    description: `${cat} updates from ${SITE.title}.`,
    selfPath: `/feeds/${cat}.xml`, entries: subset,
  }), { format: "RSS 2.0", scope: cat, count: subset.length, updated: feedUpdated(subset) });
}
for (const lang of LANGUAGES) {
  const subset = entries.filter((e) => e.language === lang);
  const rel = join("feeds", `${lang}.xml`);
  if (!subset.length) {
    skipped.push(`/feeds/${lang}.xml (no published content in '${lang}')`);
    if (existsSync(join(outDir, rel))) rmSync(join(outDir, rel));
    continue;
  }
  emit(rel, buildRss({
    title: `${SITE.title} — ${lang}`,
    description: `Updates in ${lang} from ${SITE.title}.`,
    selfPath: `/feeds/${lang}.xml`, entries: subset, language: lang,
  }), { format: "RSS 2.0", scope: `language:${lang}`, count: subset.length, updated: feedUpdated(subset) });
}

// ---- Subscription center (/feeds/) ----
const rssIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83C19.56 11.41 12.59 4.44 4 4.44Zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9ZM6.18 15.64a2.18 2.18 0 1 0 0 4.36 2.18 2.18 0 0 0 0-4.36Z"/></svg>`;
const latest = entries.slice(0, 5);
const feedRows = feeds.map((f) => {
  const url = SITE.url + f.path;
  return `        <li class="feed-row">
          <span class="feed-row__icon" aria-hidden="true">${rssIcon}</span>
          <span class="feed-row__meta"><strong>${escapeXml(f.format)}</strong> · ${escapeXml(f.scope)}<br>
          <code>${escapeXml(url)}</code><br>
          <small>${f.count} ${f.count === 1 ? "entry" : "entries"} · latest ${escapeXml(f.updated.slice(0, 10))}</small></span>
          <span class="feed-row__actions">
            <button type="button" class="btn btn--ghost" data-copy="${escapeXml(url)}">Copy URL</button>
            <a class="btn btn--ghost" href="https://feedly.com/i/subscription/feed/${encodeURIComponent(url)}" target="_blank" rel="noopener">Feedly</a>
            <a class="btn btn--ghost" href="https://www.inoreader.com/?add_feed=${encodeURIComponent(url)}" target="_blank" rel="noopener">Inoreader</a>
          </span>
        </li>`;
}).join("\n");
const previewRows = latest.map((e) =>
  `        <li><a href="${escapeXml(e.url.startsWith("http") ? e.url : SITE.url + e.url)}">${escapeXml(e.title)}</a> <small>${escapeXml(e.datePublished.slice(0, 10))}</small><br><small>${escapeXml(e.summary || "")}</small></li>`
).join("\n");

const center = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Feeds — Indrajith Bandara</title>
  <meta name="description" content="Subscribe to updates from Indrajith Bandara via RSS, Atom or JSON Feed." />
  <link rel="canonical" href="${SITE.url}/feeds/" />
  <link rel="alternate" type="application/rss+xml" title="Indrajith Bandara — RSS" href="${SITE.url}/rss.xml" />
  <link rel="alternate" type="application/atom+xml" title="Indrajith Bandara — Atom" href="${SITE.url}/atom.xml" />
  <link rel="alternate" type="application/feed+json" title="Indrajith Bandara — JSON Feed" href="${SITE.url}/feed.json" />
  <link rel="icon" type="image/svg+xml" href="/assets/icons/favicon.svg" />
  <link rel="stylesheet" href="/assets/css/style.css" />
  <style>
    .feeds-page{padding:120px 0 80px;position:relative;z-index:1}
    .feed-list{list-style:none;display:grid;gap:14px;margin:28px 0}
    .feed-row{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:18px}
    .feed-row__icon{color:var(--accent);padding-top:2px}
    .feed-row__meta{flex:1 1 260px;min-width:0}
    .feed-row__meta code{font-family:var(--font-mono);font-size:13px;word-break:break-all;color:var(--accent-soft)}
    .feed-row__actions{display:flex;gap:8px;flex-wrap:wrap}
    .feed-preview li{margin:0 0 14px}
    @media (max-width:640px){.feed-row{flex-direction:column}.feed-row__actions .btn{flex:1;text-align:center}}
  </style>
  <script>try{if(localStorage.getItem("ib-theme")==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}</script>
</head>
<body>
  <main class="container feeds-page">
    <p class="eyebrow">$ subscribe --feeds</p>
    <h1 class="section__title">Feed <span class="text-accent">Subscriptions</span></h1>
    <p class="section__lede">Follow new projects and publications without an account, an algorithm, or tracking.</p>
    <h2>New to RSS?</h2>
    <p>A feed is a simple file this site updates whenever something new is published. Paste a feed URL below into a reader app such as Feedly or Inoreader, and new entries appear there automatically — no email address needed, and you can unsubscribe at any time.</p>
    <h2>Available feeds</h2>
    <ul class="feed-list">
${feedRows}
    </ul>
    <h2>Latest entries</h2>
    <ul class="feed-preview">
${previewRows}
    </ul>
    <p><a href="/">← Back to the homepage</a></p>
  </main>
  <script>
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var url = btn.getAttribute("data-copy");
        function done() { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy URL"; }, 1600); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = url; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta); done();
        }
      });
    });
  </script>
</body>
</html>
`;
emit(join("feeds", "index.html"), center, { format: "HTML", scope: "subscription center", count: entries.length, updated: feedUpdated(entries) });

const manifest = { generatedFrom: "content/publications.json", siteUrl: SITE.url, totalEntries: entries.length, feeds, skipped };
writeFileSync(join(outDir, "feeds", "feeds-manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");

console.log(`Feeds generated: ${feeds.length} endpoints, ${entries.length} entries.`);
for (const f of feeds) console.log(`  ${f.path} (${f.format}, ${f.scope}, ${f.count} entries)`);
for (const s of skipped) console.log(`  skipped ${s}`);
