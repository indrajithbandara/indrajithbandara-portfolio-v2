// Feed generation library — zero dependencies, deterministic output.
// Used by generate.mjs, validate.mjs and feeds.test.mjs.

export const SITE = {
  // Canonical base URL already declared by index.html / sitemap.xml / robots.txt.
  // Override with SITE_URL env var if the canonical domain changes.
  url: (process.env.SITE_URL || "https://indrajithbandara.github.io").replace(/\/$/, ""),
  title: "Indrajith Bandara",
  description:
    "Cybersecurity, networking, cloud computing and open source education — projects and publications by Indrajith Bandara.",
  author: { name: "Indrajith Bandara", url: "https://indrajithbandara.github.io/" },
  language: "en",
};

export function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Strip anything that could break out of feed content: scripts, event
// handlers, javascript: URLs, iframes/objects/embeds/forms.
export function sanitizeHtml(html) {
  let out = String(html ?? "");
  out = out.replace(/<\s*(script|iframe|object|embed|form|style|link|meta)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "");
  out = out.replace(/<\s*(script|iframe|object|embed|form|style|link|meta|input|button)\b[^>]*\/?>/gi, "");
  out = out.replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  out = out.replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, '$1="#"');
  out = out.replace(/(href|src)\s*=\s*javascript:[^\s>]+/gi, '$1="#"');
  return out.trim();
}

export function rfc822(date) {
  return new Date(date).toUTCString(); // e.g. Wed, 16 Dec 2026 00:00:00 GMT
}

export function rfc3339(date) {
  return new Date(date).toISOString().replace(/\.\d{3}Z$/, "Z");
}

export function isValidDate(value) {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

// Only explicitly public, published entries are eligible. Anything marked
// draft/private/unlisted, or missing required fields, is excluded.
export function eligibleEntries(publications) {
  const seen = new Set();
  const out = [];
  for (const entry of publications) {
    if (!entry || entry.status !== "published" || entry.visibility !== "public") continue;
    if (!entry.id || !entry.title || !entry.url || !isValidDate(entry.datePublished)) continue;
    if (seen.has(entry.id)) continue; // dedupe on stable id
    seen.add(entry.id);
    out.push(entry);
  }
  out.sort((a, b) => Date.parse(b.datePublished) - Date.parse(a.datePublished) || a.id.localeCompare(b.id));
  return out;
}

export function feedUpdated(entries) {
  if (!entries.length) return "1970-01-01T00:00:00Z";
  return rfc3339(Math.max(...entries.map((e) => Date.parse(e.dateModified || e.datePublished))));
}

function absolute(url) {
  return url.startsWith("http") ? url : SITE.url + (url.startsWith("/") ? url : "/" + url);
}

function academicXml(entry, indent) {
  // Recognised namespaces only, emitted only when the data actually exists.
  const lines = [];
  if (entry.doi) lines.push(`${indent}<dc:identifier>doi:${escapeXml(entry.doi)}</dc:identifier>`);
  if (entry.orcid) lines.push(`${indent}<dc:creator orcid="${escapeXml(entry.orcid)}">${escapeXml(entry.author || SITE.author.name)}</dc:creator>`);
  if (entry.license) lines.push(`${indent}<dc:rights>${escapeXml(entry.license)}</dc:rights>`);
  if (entry.type) lines.push(`${indent}<dc:type>${escapeXml(entry.type)}</dc:type>`);
  return lines;
}

export function buildRss({ title, description, selfPath, entries, language = SITE.language }) {
  const updated = feedUpdated(entries);
  const items = entries
    .map((e) => {
      const lines = [
        "    <item>",
        `      <title>${escapeXml(e.title)}</title>`,
        `      <link>${escapeXml(absolute(e.url))}</link>`,
        `      <guid isPermaLink="false">${escapeXml(e.id)}</guid>`,
        `      <pubDate>${rfc822(e.datePublished)}</pubDate>`,
        `      <dc:creator>${escapeXml(e.author || SITE.author.name)}</dc:creator>`,
      ];
      for (const cat of e.categories || []) lines.push(`      <category>${escapeXml(cat)}</category>`);
      if (e.summary) lines.push(`      <description>${escapeXml(e.summary)}</description>`);
      if (e.contentHtml) lines.push(`      <content:encoded><![CDATA[${sanitizeHtml(e.contentHtml).replace(/\]\]>/g, "]]]]><![CDATA[>")}]]></content:encoded>`);
      lines.push(...academicXml(e, "      "));
      lines.push("    </item>");
      return lines.join("\n");
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(SITE.url)}/</link>
    <description>${escapeXml(description)}</description>
    <language>${escapeXml(language)}</language>
    <lastBuildDate>${rfc822(updated)}</lastBuildDate>
    <atom:link href="${escapeXml(SITE.url + selfPath)}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

export function buildAtom({ title, selfPath, entries, language = SITE.language }) {
  const updated = feedUpdated(entries);
  const items = entries
    .map((e) => {
      const lines = [
        "  <entry>",
        `    <title>${escapeXml(e.title)}</title>`,
        `    <id>${escapeXml(e.id)}</id>`,
        `    <link rel="alternate" type="text/html" href="${escapeXml(absolute(e.url))}"/>`,
        `    <published>${rfc3339(e.datePublished)}</published>`,
        `    <updated>${rfc3339(e.dateModified || e.datePublished)}</updated>`,
        `    <author><name>${escapeXml(e.author || SITE.author.name)}</name></author>`,
      ];
      for (const cat of e.categories || []) lines.push(`    <category term="${escapeXml(cat)}"/>`);
      if (e.summary) lines.push(`    <summary>${escapeXml(e.summary)}</summary>`);
      if (e.contentHtml) lines.push(`    <content type="html">${escapeXml(sanitizeHtml(e.contentHtml))}</content>`);
      if (e.doi) lines.push(`    <link rel="related" href="https://doi.org/${escapeXml(e.doi)}"/>`);
      lines.push(...academicXml(e, "    "));
      lines.push("  </entry>");
      return lines.join("\n");
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xml:lang="${escapeXml(language)}">
  <title>${escapeXml(title)}</title>
  <id>${escapeXml(SITE.url + selfPath)}</id>
  <link rel="alternate" type="text/html" href="${escapeXml(SITE.url)}/"/>
  <link rel="self" type="application/atom+xml" href="${escapeXml(SITE.url + selfPath)}"/>
  <updated>${updated}</updated>
  <author><name>${escapeXml(SITE.author.name)}</name><uri>${escapeXml(SITE.author.url)}</uri></author>
${items}
</feed>
`;
}

export function buildJsonFeed({ title, selfPath, entries, language = SITE.language }) {
  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title,
    home_page_url: SITE.url + "/",
    feed_url: SITE.url + selfPath,
    description: SITE.description,
    language,
    authors: [{ name: SITE.author.name, url: SITE.author.url }],
    items: entries.map((e) => {
      const item = {
        id: e.id,
        url: absolute(e.url),
        title: e.title,
        date_published: rfc3339(e.datePublished),
        authors: [{ name: e.author || SITE.author.name }],
        tags: e.categories || [],
      };
      if (e.dateModified) item.date_modified = rfc3339(e.dateModified);
      if (e.summary) item.summary = e.summary;
      if (e.contentHtml) item.content_html = sanitizeHtml(e.contentHtml);
      if (e.language) item.language = e.language;
      const ext = {};
      if (e.doi) ext.doi = e.doi;
      if (e.orcid) ext.orcid = e.orcid;
      if (e.license) ext.license = e.license;
      if (e.type) ext.type = e.type;
      if (Object.keys(ext).length) item._academic = ext;
      return item;
    }),
  };
  return JSON.stringify(feed, null, 2) + "\n";
}

// Minimal XML well-formedness checker (tag balance, declarations, CDATA,
// comments, processing instructions). Not a full schema validator.
export function checkXmlWellFormed(xml) {
  const errors = [];
  let s = String(xml);
  s = s.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "");
  s = s.replace(/<!--[\s\S]*?-->/g, "");
  s = s.replace(/<\?[\s\S]*?\?>/g, "");
  s = s.replace(/<!DOCTYPE[^>]*>/gi, "");
  const stack = [];
  const tagRe = /<(\/?)([A-Za-z_][\w:.-]*)((?:\s+[A-Za-z_][\w:.-]*(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>/g;
  let m;
  let lastIndex = 0;
  while ((m = tagRe.exec(s)) !== null) {
    const text = s.slice(lastIndex, m.index);
    if (text.includes("<")) errors.push(`Stray '<' in text near: ${text.slice(0, 40)}`);
    lastIndex = tagRe.lastIndex;
    const [, closing, name, , selfClosing] = m;
    if (selfClosing) continue;
    if (closing) {
      const open = stack.pop();
      if (open !== name) errors.push(`Mismatched closing tag </${name}>, expected </${open ?? "?"}>`);
    } else {
      stack.push(name);
    }
  }
  if (stack.length) errors.push(`Unclosed tags: ${stack.join(", ")}`);
  return errors;
}
