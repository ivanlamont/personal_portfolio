// Renders every route to static HTML after `vite build`, so each page ships real content,
// its own <title>, description and Open Graph tags, and works with JavaScript disabled.
// Production origin defaults to https://ivan.maltino.net; override with SITE_URL (set SITE_URL= empty to omit absolute URLs).
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, ".ssr");
const site = (process.env.SITE_URL ?? "https://ivan.maltino.net").replace(/\/$/, "");

const { render, pages, metaFor, legacyRedirects } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
import { readdirSync } from "node:fs";
const fontFile = readdirSync(join(dist, "assets")).find((f) => /^newsreader-latin-wght-normal-.*\.woff2$/.test(f));
const template = readFileSync(join(dist, "index.html"), "utf-8").replace(
  "</head>",
  fontFile ? `  <link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin />\n  </head>` : "</head>",
);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const abs = (path) => `${site}${path}`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ivan J. Lamont",
  jobTitle: "Chief Technology Officer",
  worksFor: { "@type": "Organization", name: "Dangan Technology" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Trinity College Dublin" },
  address: { "@type": "PostalAddress", addressRegion: "CA", addressCountry: "US" },
  sameAs: ["https://github.com/ivanlamont", "https://www.linkedin.com/in/ivan-lamont-18736a8/"],
  ...(site ? { url: `${site}/`, image: `${site}/og.jpg` } : {}),
};

function head(meta, { noindex = false } = {}) {
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    site ? `<link rel="canonical" href="${abs(meta.path)}" />` : "",
    `<meta property="og:type" content="${meta.path === "/" ? "profile" : "website"}" />`,
    `<meta property="og:site_name" content="Ivan J. Lamont" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    site ? `<meta property="og:url" content="${abs(meta.path)}" />` : "",
    `<meta property="og:image" content="${abs("/og.jpg")}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Ivan J. Lamont, independent CTO, technical leader and advisor" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    noindex ? `<meta name="robots" content="noindex" />` : "",
    meta.path === "/" ? `<script type="application/ld+json">${JSON.stringify(personLd)}</script>` : "",
  ];
  return tags.filter(Boolean).join("\n    ");
}

function page(url, meta, opts) {
  // React 19 emits hoistable resources (e.g. image preloads) at the start of the markup.
  // They belong in <head>; left inside #root they break hydration.
  let html = render(url);
  const hoisted = [];
  html = html.replace(/^(?:<link\b[^>]*\/?>)+/, (m) => {
    hoisted.push(m);
    return "";
  });
  return template
    .replace(/<!--app-head-->[\s\S]*?<!--\/app-head-->/, head(meta, opts) + (hoisted.length ? "\n    " + hoisted.join("") : ""))
    .replace('<div id="root">', `<div id="root" data-path="${url}">`)
    .replace("<!--app-html-->", html);
}

function write(path, html) {
  if (path === "/") return writeFileSync(join(dist, "index.html"), html);
  // Both /work/index.html and /work.html, so clean URLs work with or without a trailing slash on any static host.
  mkdirSync(join(dist, path.slice(1)), { recursive: true });
  writeFileSync(join(dist, path.slice(1), "index.html"), html);
  writeFileSync(join(dist, `${path.slice(1)}.html`), html);
}

for (const p of pages) {
  write(p.path, page(p.path, p));
  console.log(`prerendered ${p.path}`);
}

writeFileSync(join(dist, "404.html"), page("/404", metaFor("/404"), { noindex: true }));
console.log("prerendered /404.html");

for (const [from, to] of Object.entries(legacyRedirects)) {
  const target = site ? abs(to) : to;
  write(
    from,
    `<!doctype html><html lang="en-US"><head><meta charset="utf-8" /><title>Moved</title>` +
      `<meta name="robots" content="noindex" /><link rel="canonical" href="${target}" />` +
      `<meta http-equiv="refresh" content="0; url=${to}" /></head>` +
      `<body><p>This page has moved to <a href="${to}">${to}</a>.</p></body></html>`,
  );
}
console.log(`wrote ${Object.keys(legacyRedirects).length} legacy redirects`);

if (site) {
  const urls = pages.map((p) => `  <url><loc>${abs(p.path)}</loc></url>`).join("\n");
  writeFileSync(
    join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`);
  console.log("wrote sitemap.xml");
}

rmSync(ssrDir, { recursive: true, force: true });
