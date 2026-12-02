// Checks every external link in src/content.ts responds (status < 400).
// Empty links are reported as "not added yet" (allowed, but listed). Run in CI: npm run check:links
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../src/content.ts', import.meta.url), 'utf8').replaceAll(
  '${GITHUB}',
  'https://github.com/GaretJax6905',
);
const urls = [...new Set([...src.matchAll(/https:\/\/[^\s'`"]+/g)].map((m) => m[0]))];
let failed = 0;

// A 5xx is the host having a bad moment, not a broken link: retry twice before failing.
// GitHub throttles bots on its file pages (503 from Actions runners), so check a
// file link through raw.githubusercontent.com: same repo, branch and path.
function probeUrl(url) {
  const m = url.split('#')[0].match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
  return m ? `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}` : url.split('#')[0];
}

async function fetchWithRetry(url, tries = 3) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(probeUrl(url), { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(90_000) });
    if (res.status < 500 || attempt >= tries) return res;
    console.log(`retry ${res.status} ${url} (attempt ${attempt} of ${tries})`);
    await new Promise((r) => setTimeout(r, 5_000 * attempt));
  }
}
for (const url of urls) {
  try {
    const res = await fetchWithRetry(url);
    // LinkedIn answers bots with 999 or 429; that means "blocked", not "broken", so check it by hand.
    if ((res.status === 999 || res.status === 429) && url.includes('linkedin.com')) {
      console.log(`skip ${res.status} ${url} (LinkedIn blocks automated checks; verify manually)`);
      continue;
    }
    const ok = res.status < 400;
    if (!ok) failed++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${res.status} ${url}`);
  } catch (err) {
    failed++;
    console.log(`FAIL --- ${url} (${err.message})`);
  }
}
const missing = (src.match(/href: ''/g) || []).length;
console.log(`\n${urls.length} links checked, ${failed} failed, ${missing} not added yet.`);
process.exit(failed ? 1 : 0);
