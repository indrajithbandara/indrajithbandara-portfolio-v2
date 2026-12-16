// Adds a subtle RSS subscription link to the existing footer socials row.
// Kept separate so App.tsx stays untouched; see docs/FEEDS.md.
const RSS_SVG =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
  '<path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83C19.56 11.41 12.59 4.44 4 4.44Zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9ZM6.18 15.64a2.18 2.18 0 1 0 0 4.36 2.18 2.18 0 0 0 0-4.36Z"/></svg>';

function addFeedLink() {
  const socials = document.querySelector(".footer__socials");
  if (!socials || socials.querySelector('[data-feed-link]')) return false;
  const a = document.createElement("a");
  a.href = "/feeds/";
  a.className = "social-icon";
  a.setAttribute("aria-label", "Subscribe via RSS, Atom or JSON Feed");
  a.title = "Subscribe via RSS / Atom / JSON Feed";
  a.dataset.feedLink = "true";
  a.innerHTML = RSS_SVG;
  socials.appendChild(a);
  return true;
}

if (!addFeedLink()) {
  const observer = new MutationObserver(() => {
    if (addFeedLink()) observer.disconnect();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 10000);
}
