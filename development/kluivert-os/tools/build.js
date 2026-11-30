#!/usr/bin/env node
/*
  KLUIVERT OS — reproducible build of the portfolio (Node.js only, no npm dependencies).

  Usage (from development/kluivert-os):  node tools/build.js [--out <dir>] [--check]
    --out <dir>   where to write index.html, kpc-game.html and pdfs/Kluivert_Personal_Mission_Statement.pdf
                  (default: repository root, two levels up)
    --check       build into a temp folder and compare with the files already in the output dir;
                  exits with code 1 if anything differs (nothing is written)

  Inputs (all under src/):
    site/styles/*.css          concatenated in file-name order inside <style>
    site/markup/10-icons.html  SVG icon sprite
    site/markup/20-screens.html intro, game mode, Kian's Room, boot layer, KLUIVERT OS shell
    site/markup/30-app-templates.html  window contents (About, Resume, Certificates, …)
    site/scripts/runtime.js    application runtime, contains the placeholder %%HYDRATE%%
    site/scripts/app-hydrate.js per-app behaviour injected at %%HYDRATE%%
    assets/                    images (%%IMG_…%% placeholders): copied to img/ or inlined as data: URIs
    public/                    copied verbatim to the site root (favicon, og-image.jpg, sitemap.xml, 404.html)
    content/mission.json       7HHEP.EXE mission statement: filled into the app (%%MISSION_…%%) and
                               rendered to pdfs/Kluivert_Personal_Mission_Statement.pdf (tools/pdf/mission-pdf.js)
    game/kpc-game.es.html      original game; tools/translate-game.js produces the English build

  SAFETY: code is never passed as a *string* replacement to String.prototype.replace
  ($$ would become $). Use inject() / function replacers only.
*/
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');                 // development/kluivert-os
const SRC = path.join(ROOT, 'src');
const REPO_ROOT = path.resolve(ROOT, '..', '..');          // repository root = what GitHub Pages publishes
const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const outArg = args.indexOf('--out') >= 0 ? args[args.indexOf('--out') + 1] : null;
if (!outArg && !(fs.existsSync(path.join(REPO_ROOT, 'pdfs')) && fs.existsSync(path.join(REPO_ROOT, 'index.html'))))
  throw Error('repository root not found at ' + REPO_ROOT + ' (expected index.html and pdfs/); pass --out <dir>');
const OUT_FINAL = path.resolve(outArg || REPO_ROOT);
const OUT = CHECK ? fs.mkdtempSync(path.join(os.tmpdir(), 'kluivert-os-build-')) : OUT_FINAL;

const read = p => fs.readFileSync(path.join(SRC, p), 'utf8');
const inject = (src, token, code) => {
  const parts = src.split(token);
  if (parts.length !== 2) throw Error(`placeholder ${token} must appear exactly once (found ${parts.length - 1})`);
  return parts[0] + code + parts[1];
};
const SITE_URL = 'https://ts-klay27.github.io/IPOPortfolioklay/';
const hash = buf => require('crypto').createHash('sha256').update(buf).digest('hex').slice(0, 10);
const countDD = s => (s.match(/\$\$\(/g) || []).length;

// ---------- 1. compose index.html ----------
const stylesDir = path.join(SRC, 'site/styles');
const styles = fs.readdirSync(stylesDir).filter(f => f.endsWith('.css')).sort().map(f => read('site/styles/' + f));
if (styles.length < 4) throw Error('expected the style files, found ' + styles.length);   // every file is included, in name order
const hydrate = read('site/scripts/app-hydrate.js');
const runtimeSrc = read('site/scripts/runtime.js');
const runtime = inject(runtimeSrc, '%%HYDRATE%%', hydrate);
if (!runtime.includes(hydrate)) throw Error('hydrate block was not injected verbatim');
if (countDD(runtime) !== countDD(runtimeSrc) + countDD(hydrate)) throw Error('$$( count changed during injection');

// Translations (English is the source text in the markup). Inlined as JSON, parsed by the page only when chosen.
const I18N_LANGS = ['es', 'ca'];
const i18nScripts = I18N_LANGS.map(l => `<script type="application/json" id="i18n-${l}">${JSON.stringify(JSON.parse(read(`i18n/${l}.json`))).replace(/</g, '\\u003c')}</script>`).join('\n');

let html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#071A1F">
<meta name="color-scheme" content="dark">
<meta name="description" content="KLUIVERT — the interactive portfolio of Kluivert Manuel Peralta Carrera, IT Systems & Networks student. Step into Kian's Room and boot KLUIVERT OS.">
<title>Kian's Room | KLUIVERT — Kluivert Peralta</title>
<link rel="canonical" href="${SITE_URL}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="KLUIVERT OS">
<meta property="og:url" content="${SITE_URL}">
<meta property="og:title" content="Kluivert Peralta — Interactive Portfolio">
<meta property="og:description" content="IT Systems & Networks student. Step into Kian's Room and boot KLUIVERT OS: resume, certificates, projects and a 3D puzzle game.">
<meta property="og:image" content="${SITE_URL}og-image.jpg?v=${hash(fs.readFileSync(path.join(SRC, 'public/og-image.jpg')))}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="KLUIVERT portfolio intro screen">
<meta property="og:locale" content="en_GB">
<meta property="og:locale:alternate" content="es_ES">
<meta property="og:locale:alternate" content="ca_ES">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Kluivert Peralta — Interactive Portfolio">
<meta name="twitter:description" content="IT Systems & Networks student. Step into Kian's Room and boot KLUIVERT OS.">
<meta name="twitter:image" content="${SITE_URL}og-image.jpg">
<style>
${styles.join('\n')}
</style>
</head>
<body>
<noscript><p style="padding:24px;font-family:sans-serif;color:#E2F3F1">This interactive portfolio needs JavaScript. Contact: kluivertp27@gmail.com</p></noscript>

${read('site/markup/10-icons.html')}
${read('site/markup/20-screens.html')}
${read('site/markup/30-app-templates.html')}
${i18nScripts}
<script>
${runtime}
</script>
</body>
</html>
`;

// ---------- 2. 7HHEP.EXE mission statement: one source → app text + PDF ----------
const { buildMissionPdf } = require('./pdf/mission-pdf.js');
const { checkMissionPdf } = require('./verify/check-mission-pdf.js');
const MISSION_PDF = 'Kluivert_Personal_Mission_Statement.pdf';
const mission = JSON.parse(read('content/mission.json'));
const missionPdf = buildMissionPdf(mission);
const pdfCheck = checkMissionPdf(missionPdf, mission);
if (!pdfCheck.ok) throw Error('mission PDF check failed: ' + pdfCheck.problems.join('; '));
fs.mkdirSync(path.join(OUT, 'pdfs'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'pdfs', MISSION_PDF), missionPdf);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Key sentences highlighted in the app (the text itself is unchanged; the PDF stays plain).
let highlighted = 0;
const markUp = p => (mission.highlights || []).reduce((html, h) => {
  const parts = html.split(esc(h));
  if (parts.length > 2) throw Error('highlight appears more than once in a paragraph: ' + h);
  if (parts.length === 2) highlighted++;
  return parts.join(`<mark>${esc(h)}</mark>`);
}, esc(p));
const missionTokens = {
  MISSION_HEADLINE: mission.headline.map(l => `<span>${esc(l)}</span>`).join(''),
  MISSION_PARAGRAPHS: mission.paragraphs.map(p => `<p>${markUp(p)}</p>`).join('\n'),
  MISSION_PRINCIPLE: esc(mission.principle),
  MISSION_VALUES: mission.values.map(([name, icon], i) => `<li style="--i:${i}"><span class="hx-vi"><svg class="i"><use href="#${icon}"/></svg></span>${esc(name)}</li>`).join(''),
  MISSION_PDF: MISSION_PDF,
  MISSION_PDF_LABEL: MISSION_PDF.split('_').join('_<wbr>'),         // file name with line-break opportunities
  MISSION_PDF_KB: String(Math.max(1, Math.round(missionPdf.length / 1024))),
};
if (highlighted !== (mission.highlights || []).length) throw Error(`only ${highlighted} of ${mission.highlights.length} mission highlights were found in the text`);

// ---------- 3. inline images and fill content placeholders ----------
const A = f => path.join(SRC, 'assets', f);
const uri = (f, mime) => `data:${mime};base64,` + fs.readFileSync(A(f)).toString('base64');
// Large images are published as separate files in img/ (cached, loaded only when their window opens), with a
// content hash in the query string so a changed image is never served stale. The CV pages stay inline on purpose:
// as data URIs they are not crawlable/indexable as standalone image files (they show contact details).
const IMG_DIR = 'img';
const OUT_IMAGES = [];
const file = f => { OUT_IMAGES.push(f); return `${IMG_DIR}/${f}?v=${hash(fs.readFileSync(A(f)))}`; };
const images = { IMG_PORTRAIT: file('portrait.webp'), IMG_PORTRAIT_SM: uri('portrait-sm.webp', 'image/webp'), IMG_CV1: uri('resume-1.webp', 'image/webp'), IMG_CV3: uri('resume-3.webp', 'image/webp') };
for (let i = 1; i <= 11; i++) images['IMG_CERT' + i] = file(`certificates-${i}.webp`);
const tokens = { ...images, ...missionTokens };
html = html.replace(/%%([A-Z0-9_]+)%%/g, (m, k) => { if (!(k in tokens)) throw Error('unknown placeholder ' + k); return tokens[k]; });
if (/%%[A-Z0-9_]+%%/.test(html)) throw Error('unresolved placeholder left in output');
fs.writeFileSync(path.join(OUT, 'index.html'), html);
fs.mkdirSync(path.join(OUT, IMG_DIR), { recursive: true });
for (const f of OUT_IMAGES) fs.copyFileSync(A(f), path.join(OUT, IMG_DIR, f));
// Static site files copied as they are: favicon, share image, sitemap, 404 page.
const PUBLIC = fs.readdirSync(path.join(SRC, 'public')).sort();
for (const f of PUBLIC) fs.copyFileSync(path.join(SRC, 'public', f), path.join(OUT, f));

// ---------- 4. KPC GAME (English) ----------
execFileSync(process.execPath, [path.join(__dirname, 'translate-game.js'), path.join(SRC, 'game/kpc-game.es.html'), path.join(OUT, 'kpc-game.html')], { stdio: 'pipe' });
// Spanish (the original text, with the KPC GAME name) and Catalan builds of the game, opened when the portfolio is in that language.
const GAMES = ['kpc-game.html', ...I18N_LANGS.map(l => `kpc-game.${l}.html`)];
for (const l of I18N_LANGS) execFileSync(process.execPath, [path.join(__dirname, 'localize-game.js'), path.join(SRC, 'game/kpc-game.es.html'), path.join(SRC, `i18n/game-${l}.json`), path.join(OUT, `kpc-game.${l}.html`)], { stdio: 'pipe' });

// ---------- 5. Content-Security-Policy ----------
// GitHub Pages cannot send headers, so the policy goes in a <meta>. Only the page's own inline scripts may run
// (allowed by their sha256), nothing is loaded from other sites, no plugins, no <base> hijack, forms stay on-site.
// Inline styles stay allowed: the markup uses style="--i:…" custom properties everywhere.
const crypto = require('crypto');
const csp = t => {
  const hashes = [...t.matchAll(/<script(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/g)]
    .map(m => `'sha256-${crypto.createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
  if (!hashes.length) throw Error('no inline script found for the CSP');
  return [`default-src 'self'`, `script-src ${hashes.join(' ')}`, `style-src 'self' 'unsafe-inline'`, `img-src 'self' data:`,
    `font-src 'self'`, `connect-src 'self'`, `frame-src 'self'`, `worker-src 'none'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'self'`].join('; ');
};
for (const f of ['index.html', ...GAMES, '404.html']) {
  const fp = path.join(OUT, f), t = fs.readFileSync(fp, 'utf8');
  if (t.includes('Content-Security-Policy')) throw Error(f + ' already has a CSP');
  const parts = t.split(/(<meta charset="utf-8">)/i);
  if (parts.length !== 3) throw Error(f + ': expected exactly one <meta charset="utf-8">');
  fs.writeFileSync(fp, parts[0] + parts[1] + '\n<meta http-equiv="Content-Security-Policy" content="' + csp(t) + '">' + parts[2]);
}

// ---------- 5. syntax check of every inline script ----------
const vm = require('vm');
for (const f of ['index.html', ...GAMES, '404.html']) {
  const t = fs.readFileSync(path.join(OUT, f), 'utf8');
  for (const m of t.matchAll(/<script(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(m[1], { filename: f });
}

const kb = f => (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0) + ' KB';
if (CHECK) {
  let same = true;
  for (const f of ['index.html', ...GAMES, 'pdfs/' + MISSION_PDF, ...PUBLIC, ...OUT_IMAGES.map(f => IMG_DIR + '/' + f)]) {
    const a = fs.readFileSync(path.join(OUT, f)), b = fs.existsSync(path.join(OUT_FINAL, f)) ? fs.readFileSync(path.join(OUT_FINAL, f)) : null;
    const eq = b && a.equals(b); same = same && eq;
    console.log(`${f}: ${eq ? 'identical' : 'DIFFERS'} to ${path.join(OUT_FINAL, f)}`);
  }
  fs.rmSync(OUT, { recursive: true, force: true });
  process.exit(same ? 0 : 1);
}
console.log(`built index.html (${kb('index.html')}), ${GAMES.map(g => `${g} (${kb(g)})`).join(', ')} and pdfs/${MISSION_PDF} (${kb('pdfs/' + MISSION_PDF)}) in ${OUT}`);
