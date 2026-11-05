#!/usr/bin/env node

const [url, expectedOrigin] = process.argv.slice(2);

if (!url) {
  console.error(
    "Usage: node scripts/verify-rendered-seo.mjs <url> [expected-origin]",
  );
  process.exit(2);
}

const response = await fetch(url, { redirect: "follow" });
const html = await response.text();
const checks = [];

function record(name, pass, detail = "") {
  checks.push({ name, pass, detail });
}

function firstMatch(pattern) {
  return html.match(pattern)?.[1]?.trim() ?? "";
}

const title = firstMatch(/<title[^>]*>([\s\S]*?)<\/title>/i);
const description = firstMatch(
  /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i,
);
const canonical = firstMatch(
  /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["'][^>]*>/i,
);
const h1 = firstMatch(/<h1[^>]*>([\s\S]*?)<\/h1>/i).replace(/<[^>]+>/g, " ");
const jsonLdBlocks = [
  ...html.matchAll(
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
  ),
];

record("HTTP status is 2xx", response.ok, String(response.status));
record("title exists", Boolean(title), title);
record("meta description exists", Boolean(description), description);
record("canonical exists", Boolean(canonical), canonical);
record("H1 exists in initial HTML", Boolean(h1), h1.replace(/\s+/g, " "));
record("no localhost leak", !/localhost(?::\d+)?/i.test(html));

if (expectedOrigin) {
  record(
    "canonical uses expected origin",
    canonical.startsWith(expectedOrigin.replace(/\/$/, "")),
    canonical,
  );
}

let invalidJsonLd = 0;
for (const block of jsonLdBlocks) {
  try {
    JSON.parse(block[1]);
  } catch {
    invalidJsonLd += 1;
  }
}
record(
  "JSON-LD parses",
  invalidJsonLd === 0,
  `${jsonLdBlocks.length} block(s), ${invalidJsonLd} invalid`,
);

for (const check of checks) {
  console.log(`${check.pass ? "PASS" : "FAIL"}  ${check.name}${check.detail ? ` — ${check.detail}` : ""}`);
}

if (checks.some((check) => !check.pass)) process.exit(1);
