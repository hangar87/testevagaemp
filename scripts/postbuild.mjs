// Runs after `next build`, on the static files in out/.
//
// 1. Host comment guard. Netlify inserts a "hosted on Netlify" HTML comment
//    right after <meta charset> on production pages. React hydrates the whole
//    document, finds a node it did not render and throws a hydration error
//    (#418), then re-renders the page from scratch. A tiny inline script placed
//    right after <meta charset> runs while the HTML is still being parsed,
//    before any Next.js script can start. It removes comments from <head>
//    (and the line break before them), then removes itself, so React finds
//    exactly the HTML it rendered.
//
// 2. Content-Security-Policy. Writes out/_headers with a policy that allows
//    only this site's own files plus the exact inline scripts in this build,
//    pinned by SHA-256 hash. Any injected script is blocked.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "out";
const CHARSET_TAG = '<meta charSet="utf-8"/>';
const HEAD_GUARD =
  "<script>[].slice.call(document.head.childNodes).forEach(function(n){" +
  "if(n.nodeType===8||(n.nodeType===3&&!n.data.trim()))n.remove()});" +
  "document.currentScript.remove();</script>";

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

const sha256 = (text) => `'sha256-${createHash("sha256").update(text, "utf8").digest("base64")}'`;

const scriptHashes = new Set();
const styleHashes = new Set();
let styleAttributes = 0;

for (const file of htmlFiles(OUT_DIR)) {
  let html = readFileSync(file, "utf8");

  if (!html.includes(CHARSET_TAG)) {
    console.error(`postbuild: ${file} has no ${CHARSET_TAG}; cannot place the head comment guard.`);
    process.exit(1);
  }
  html = html.replace(CHARSET_TAG, CHARSET_TAG + HEAD_GUARD);
  writeFileSync(file, html);

  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/i.test(attrs) || body.length === 0) continue;
    // JSON-LD is data, never executed, so CSP does not apply to it.
    if (/type\s*=\s*["']?application\/ld\+json/i.test(attrs)) continue;
    scriptHashes.add(sha256(body));
  }

  for (const [, body] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (body.length > 0) styleHashes.add(sha256(body));
  }

  styleAttributes += (html.match(/\sstyle\s*=\s*["']/gi) ?? []).length;
}

if (styleAttributes > 0) {
  console.error(`postbuild: found ${styleAttributes} inline style attribute(s); the CSP would block them.`);
  process.exit(1);
}

const policy = [
  "default-src 'none'",
  `script-src 'self' ${[...scriptHashes].join(" ")}`,
  `style-src 'self'${styleHashes.size ? " " + [...styleHashes].join(" ") : ""}`,
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

writeFileSync(join(OUT_DIR, "_headers"), `/*\n  Content-Security-Policy: ${policy}\n`);
console.log(
  `postbuild: head comment guard added, ${OUT_DIR}/_headers written ` +
    `(${scriptHashes.size} script hash(es), ${styleHashes.size} style hash(es)).`,
);
