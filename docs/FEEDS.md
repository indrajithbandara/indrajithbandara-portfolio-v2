# Feed Infrastructure

RSS 2.0, Atom 1.0 (RFC 4287) and JSON Feed 1.1 for this site, generated
automatically at build time from a single source of truth. No backend, no
paid service, no tracking.

## Architecture

```
content/publications.json        <- single source of truth (edit this)
        |
scripts/feeds/generate.mjs       <- zero-dependency Node generator
        |
public/rss.xml                   <- RSS 2.0, all updates
public/atom.xml                  <- Atom 1.0, all updates
public/feed.json                 <- JSON Feed 1.1, all updates
public/feeds/<category>.xml      <- only when that category has content
public/feeds/<language>.xml      <- only when that language has content
public/feeds/index.html          <- /feeds/ subscription center
public/feeds/feeds-manifest.json <- machine-readable endpoint inventory
        |
vite build -> dist/              <- public/ is copied verbatim
scripts/feeds/validate.mjs       <- runs before and after the Vite build
```

`npm run build` = generate feeds → validate `public/` → `vite build` →
validate `dist/`. A malformed mandatory feed fails the build and therefore
the deployment. Generated files are also committed under `public/` so the
endpoints exist in the repository itself.

## Endpoints

Always generated:

| Endpoint | Format | Scope |
| --- | --- | --- |
| `/rss.xml` | RSS 2.0 | All updates |
| `/atom.xml` | Atom 1.0 | All updates |
| `/feed.json` | JSON Feed 1.1 | All updates |
| `/feeds/` | HTML | Subscription center |

Generated only when matching published content exists (empty categories are
skipped, never faked): `/feeds/blog.xml`, `/feeds/research.xml`,
`/feeds/books.xml`, `/feeds/projects.xml`, `/feeds/technology.xml`,
`/feeds/transparency.xml`, `/feeds/changelog.xml`, `/feeds/si.xml`,
`/feeds/en.xml`, `/feeds/ta.xml`.

At introduction the site's only dated, public, syndication-ready content is
the Featured Projects section, so `projects`, `technology` and `en` feeds
exist (8 entries each) and the rest are skipped. The generator re-checks on
every build, so a category/language feed appears automatically once real
content is added, and disappears if its content is removed.

Canonical base URL is `https://indrajithbandara.github.io` (as already
declared by `index.html`, `sitemap.xml` and `robots.txt`). Override with the
`SITE_URL` environment variable if the canonical domain changes. Note:
`public/CNAME` currently names a different host — reconcile that before
relying on feed URLs in production.

## Content eligibility

An entry is syndicated only when **all** of these hold:

- `status` is `"published"` and `visibility` is `"public"`;
- it has a stable unique `id`, a `title`, a `url`, and a valid
  `datePublished`.

Drafts, private items and anything confidential are excluded. **Never add
private RTI/FOI correspondence** — only explicitly public records belong
here. Entries are deduplicated by `id` and sorted newest first. Output is
deterministic: the same input produces byte-identical feeds (feed timestamps
derive from entry dates, never from the build clock).

## Adding a publication

Append an object to `publications` in `content/publications.json`:

```json
{
  "id": "https://indrajithbandara.github.io/#unique-stable-slug",
  "title": "Title of the work",
  "url": "/path-or-absolute-url",
  "summary": "One or two sentence abstract/summary.",
  "contentHtml": "<p>Optional full HTML; it is sanitised before syndication.</p>",
  "type": "project | article | preprint | paper | book | report | dataset",
  "categories": ["research", "technology"],
  "language": "en",
  "author": "Indrajith Bandara",
  "datePublished": "2026-12-16T00:00:00Z",
  "dateModified": "2026-12-20T00:00:00Z",
  "status": "published",
  "visibility": "public"
}
```

Rules:

- `id` is permanent. Never change or reuse an id once published — feed
  readers use it to detect new vs. already-seen entries.
- Use real dates only. Do not invent publication dates, DOIs, authors or
  statistics.
- Academic metadata is optional and emitted only when present: `doi`
  (Dublin Core `dc:identifier` + Atom `rel="related"` link to doi.org),
  `orcid`, `license` (`dc:rights`), `type` (`dc:type`). JSON Feed carries
  these under an `_academic` extension object.
- Sinhala, English and Tamil Unicode are fully supported (UTF-8 throughout).

## Adding a category or language

Add the name to `CATEGORIES` / `LANGUAGES` in `scripts/feeds/generate.mjs`,
tag entries with it, and rebuild. The feed file, subscription-center row and
manifest entry are created automatically once at least one published entry
matches.

## Validation and tests

```bash
npm run test:feeds      # unit tests (node:test): escaping, sanitisation,
                        # dates, dedupe, eligibility, RSS/Atom/JSON shape,
                        # Unicode, empty feeds, determinism
npm run feeds:generate  # regenerate public/ feeds + subscription center
npm run feeds:validate  # structural validation of public/ (or: node
                        # scripts/feeds/validate.mjs dist)
npm run build           # generate + validate + vite build + validate dist
```

The validator checks XML well-formedness, RSS 2.0 / Atom namespace / JSON
Feed 1.1 markers, required elements, duplicate ids, parseable dates,
canonical HTTPS self URLs, unsafe markup, manifest/disk consistency, and
autodiscovery tags in `index.html`. It is a structural checker, not a full
schema validator — for external verification use the W3C Feed Validation
Service or a feed reader against the deployed URLs.

CI: `.github/workflows/feeds.yml` runs tests, generation, validation, type
check and build on pull requests and pushes to `main` (read-only
permissions). The existing deploy workflow keeps its permissions and gains
the feed tests; its build step now fails on malformed feeds before anything
is deployed. Only first-party `actions/*` actions are used, at the versions
already present in the repository.

## Security and privacy

- HTML content is sanitised (scripts, iframes, forms, event handlers and
  `javascript:` URLs stripped) and XML-escaped; CDATA break-out is escaped.
- Only `published` + `public` entries are emitted; there is no automatic
  ingestion of email, RTI files or any private source.
- No tracking pixels, analytics or external requests in feeds or in the
  subscription center (Feedly/Inoreader links are plain outbound links).

## Troubleshooting

- **Feed missing after adding content** — check `status`/`visibility`, a
  valid `datePublished`, and that the category/language is listed in
  `generate.mjs`. Run `npm run feeds:generate` and read its skipped list.
- **Validation fails on canonical URL** — `SITE_URL` differs from the URL
  baked into committed feeds; regenerate with the intended value.
- **Reader shows duplicates** — an entry `id` was changed; restore the
  original id.
- **Wrong domain in feeds** — set `SITE_URL` (and fix `public/CNAME` /
  canonical tags to match) and regenerate.

## Maintenance

- Edit only `content/publications.json`; never hand-edit generated files in
  `public/` (they are overwritten on every build).
- Keep entry ids stable forever; mark corrections with `dateModified`.
- When a new content type goes live on the site (blog, research, books…),
  add its entries with real metadata and the corresponding feed appears.

## CI workflow files (manual step)

The automation that prepared this change could not write under
`.github/workflows/` (the GitHub App lacks the workflows permission), so the
two workflow files are included as copies in `docs/ci/`:

- `docs/ci/feeds.yml` → copy to `.github/workflows/feeds.yml` (new PR/push
  feed-validation workflow).
- `docs/ci/deploy.yml` → replace `.github/workflows/deploy.yml` (same
  deployment, plus feed unit tests; the build step already regenerates and
  validates feeds, so deployment fails on malformed mandatory feeds even
  before this file is copied).

Copy them in the GitHub web UI or a local clone, then delete `docs/ci/`.
