// Redirect pages for old addresses that differ from a real page only in letter case, such as
// /StrengthIQ/SUPPORT (the App Store listing links there). Astro's `redirects` can't express
// these: on a case-insensitive disk (macOS) /StrengthIQ/ and /strengthiq/ are one folder, so
// the build breaks. This writes the files after the build, and only on a case-sensitive disk,
// as on the Linux machine that builds the site for GitHub Pages. GitHub Pages serves
// /StrengthIQ/SUPPORT from StrengthIQ/SUPPORT.html.
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const page = (to) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved</title>
<meta http-equiv="refresh" content="0; url=${escape(to)}">
<link rel="canonical" href="${escape(to)}">
<meta name="robots" content="noindex">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head>
<body><p>This page has moved to <a href="${escape(to)}">${escape(to)}</a>.</p></body>
</html>
`;

function caseSensitive(dir) {
  const probe = join(dir, '.Case-Probe');
  writeFileSync(probe, '');
  const sensitive = !existsSync(join(dir, '.case-probe'));
  rmSync(probe);
  return sensitive;
}

/** @param {Record<string, string>} redirects  file under the output folder → address to send to */
export default function legacyRedirects(redirects) {
  return {
    name: 'legacy-redirects',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        if (!caseSensitive(out)) {
          logger.info('case-insensitive disk: old mixed-case redirects are only written in CI');
          return;
        }
        for (const [file, to] of Object.entries(redirects)) {
          const path = join(out, file);
          if (existsSync(path)) throw new Error(`legacy-redirects: ${file} is a real page`);
          mkdirSync(dirname(path), { recursive: true });
          writeFileSync(path, page(to));
          logger.info(`${file} → ${to}`);
        }
      },
    },
  };
}
