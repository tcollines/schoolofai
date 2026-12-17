// Renders the short-course videos: one 1080p slide frame per narration beat, timed from <courseDir>/work/<id>.json,
// joined with the mastered narration. Also writes the lesson thumbnails and the audio-only versions.
// Same look as the Digital Literacy course (docs/digital-literacy/build.mjs).
// usage: CHROME=<chrome binary> node build.mjs <courseDir> <ffmpeg> <outPublicDir> [lesson ids...]
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [CDIR, FF, OUTREL, ...ONLY] = process.argv.slice(2);
const OUT = path.resolve(OUTREL);
const { LESSONS, META } = await import(pathToFileURL(path.resolve(CDIR, 'course.mjs')).href);
process.chdir(CDIR);
const THUMBS_ONLY = !!process.env.THUMBS_ONLY; // re-render only the thumbnails
const COURSE = META.short;
const NLESSONS = LESSONS.filter(L => L.n > 0).length;
for (const d of ['video', 'audio', 'thumb']) fs.mkdirSync(`${OUT}/${d}`, { recursive: true });

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;background:#faf8f5;font-family:'DM Sans',sans-serif;color:#1c1917;position:relative;overflow:hidden}
.glow{position:absolute;right:-260px;top:-260px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,#ede9fe 0%,rgba(237,233,254,0) 70%)}
.glow2{position:absolute;left:-300px;bottom:-380px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,#fef3c7 0%,rgba(254,243,199,0) 70%)}
.bar{position:absolute;left:0;right:0;top:0;height:84px;display:flex;align-items:center;justify-content:space-between;padding:0 96px;font-size:24px;color:#57534e;border-bottom:1px solid #e7e2da;background:rgba(250,248,245,.7)}
.bar b{color:#6d28d9;font-weight:700;letter-spacing:.02em}
.foot{position:absolute;left:96px;right:96px;bottom:40px;font-size:22px;color:#78716c;display:flex;justify-content:space-between}
.wrap{position:absolute;left:96px;right:96px;top:140px;bottom:100px}
h1{font-family:'Fraunces',serif;font-weight:600;font-size:96px;line-height:1.06;letter-spacing:-.01em}
h2{font-family:'Fraunces',serif;font-weight:600;font-size:70px;line-height:1.1;margin-bottom:40px}
.eyebrow{font-size:26px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6d28d9;margin-bottom:20px}
.it{opacity:0;transform:translateY(12px)}
.it.on{opacity:1;transform:none}
.card{background:#fff;border:1.5px solid #e7e2da;border-radius:28px;padding:30px 34px}
.card.now{border-color:#6d28d9;box-shadow:0 0 0 5px #ede9fe}
.num{display:inline-flex;width:62px;height:62px;border-radius:31px;background:#6d28d9;color:#fff;font-weight:700;font-size:30px;align-items:center;justify-content:center;flex:none}
.num.ok{background:#16a34a}
.violet{color:#5b21b6}
.pill{display:inline-block;background:#ede9fe;color:#5b21b6;border-radius:999px;padding:10px 26px;font-size:30px;font-weight:600}
.center{height:100%;display:flex;flex-direction:column;justify-content:center}
.emoji{font-family:'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif}
`;

const esc = s => s;
const page = (L, inner, bare = false) => `<html><head><style>${CSS}</style></head><body><div class="glow"></div><div class="glow2"></div>
${bare ? '' : `<div class="bar"><span><b>WELILE SCHOOL OF AI</b> &nbsp;·&nbsp; ${COURSE}</span><span>${L.mod} · ${L.title}</span></div>`}
<div class="wrap">${inner}</div><div class="foot"><span>Welile School of AI · Free course</span><span>${L.n === 0 ? 'Welcome' : `Lesson ${L.n} of ${NLESSONS}`}</span></div></body></html>`;
const vis = (n, at) => `it ${n >= at ? 'on' : ''}`;
const now = (n, at) => (n === at ? 'now' : '');

const R = {
  cover: (s, n, L) => page(L, `<div class="center"><div class="eyebrow">${s.eyebrow}</div><h1 style="font-size:${s.title.length > 40 ? 90 : s.title.length > 24 ? 108 : (L.n === 0 ? 132 : 124)}px">${s.title}</h1>
    <p style="font-size:44px;margin-top:40px;color:#44403c;max-width:1400px;line-height:1.35">${s.sub}</p>
    ${s.pills ? `<div class="${vis(n, 1)}" style="margin-top:48px;display:flex;gap:18px">${s.pills.map(p => `<span class="pill">${p}</span>`).join('')}</div>` : ''}
    ${!s.pills && n >= 1 ? `<div style="margin-top:56px;font-size:34px;color:#57534e"><span class="pill">By the end of this lesson</span></div>` : ''}</div>`, true),
  big: (s, n, L) => page(L, `<div class="center" style="${s.emoji ? 'padding-right:420px' : ''}">
    ${s.emoji ? `<div class="emoji" style="position:absolute;right:40px;top:50%;transform:translateY(-50%);width:380px;height:380px;border-radius:50%;background:#ede9fe;display:flex;align-items:center;justify-content:center;font-size:160px">${s.emoji}</div>` : ''}
    <div class="eyebrow">${s.eyebrow}</div><h1 style="font-size:${s.title.length > 60 ? 78 : 92}px">${s.title}</h1>
    ${(s.lines || []).map((l, i) => `<p class="${vis(n, i + 1)}" style="font-size:42px;margin-top:${i ? 18 : 44}px;color:#44403c;line-height:1.35">${l}</p>`).join('')}</div>`),
  // five or more items: a compact layout so the last card stays clear of the footer (17 Dec 2026)
  list: (s, n, L) => { const k = s.items.length >= 5; return page(L, `<div class="eyebrow">${s.eyebrow}</div><h2 style="${k ? 'margin-bottom:28px' : ''}">${s.title}</h2>
    <div style="display:flex;flex-direction:column;gap:${k ? 12 : 20}px">${s.items.map((it, i) => {
      const [a, b] = Array.isArray(it) ? it : [it, ''];
      return `<div class="card ${vis(n, i + 1)} ${now(n, i + 1)}" style="display:flex;align-items:center;gap:30px;padding:${k ? 10 : 22}px 34px">
      <span class="num ${s.check ? 'ok' : ''}" style="${k ? 'width:54px;height:54px;font-size:26px' : ''}">${s.check ? '✓' : i + 1}</span><div><div style="font-size:${k ? 36 : 40}px;font-weight:700;line-height:1.2">${a}</div>${b ? `<div style="font-size:${k ? 26 : 30}px;color:#57534e;margin-top:${k ? 2 : 4}px">${b}</div>` : ''}</div></div>`;
    }).join('')}</div>`); },
  try: (s, n, L) => page(L, `<div style="display:flex;align-items:center;gap:22px;margin-bottom:18px"><span class="pill" style="background:#fef3c7;color:#92400e">⏸ Pause the video</span><span class="eyebrow" style="margin:0">${s.eyebrow}</span></div>
    <h2>${s.title}</h2><div style="display:flex;flex-direction:column;gap:20px">${s.items.map((it, i) => `<div class="card ${vis(n, i + 1)} ${now(n, i + 1)}" style="display:flex;align-items:center;gap:30px;padding:24px 34px">
      <span class="num" style="background:#d97706">${i + 1}</span><div style="font-size:40px;font-weight:600;line-height:1.25">${it}</div></div>`).join('')}</div>`),
  cards: (s, n, L) => {
    const c = s.cols || 3, rows = Math.ceil(s.cards.length / c), tall = rows === 1 ? 520 : (rows === 2 ? 330 : 240);
    return page(L, `<div class="eyebrow">${s.eyebrow}</div><h2>${s.title}</h2>
    <div style="display:grid;grid-template-columns:repeat(${c},1fr);gap:26px">${s.cards.map(([e, h, t], i) => `<div class="card ${vis(n, i + 1)} ${now(n, i + 1)}" style="min-height:${tall}px;display:flex;flex-direction:column;justify-content:center;${c > 2 ? 'align-items:center;text-align:center' : ''}">
      <div class="emoji" style="font-size:${t ? (rows > 1 ? 76 : 110) : 90}px;line-height:1">${e}</div><div style="font-size:${c > 3 ? 36 : 40}px;font-weight:700;margin-top:16px;line-height:1.2">${h}</div>${t ? `<div style="font-size:${c > 3 ? 26 : 29}px;color:#57534e;margin-top:10px;line-height:1.3">${t}</div>` : ''}</div>`).join('')}</div>`);
  },
  compare: (s, n, L) => page(L, `<div class="eyebrow">${s.eyebrow}</div><h2>${s.title}</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:34px">${[s.left, s.right].map(([e, h, t], i) => `<div class="card ${vis(n, i + 1)} ${now(n, i + 1)}" style="min-height:${s.note ? 440 : 520}px;display:flex;flex-direction:column;justify-content:center;padding:40px 50px">
      <div class="emoji" style="font-size:110px;line-height:1">${e}</div><div style="font-family:Fraunces,serif;font-size:62px;font-weight:600;margin-top:20px;color:#5b21b6">${h}</div><div style="font-size:38px;color:#292524;margin-top:14px;line-height:1.35">${t}</div></div>`).join('')}</div>
    ${s.note ? `<p class="${vis(n, 3)}" style="font-size:36px;margin-top:34px;color:#44403c">${s.note}</p>` : ''}`),
  flow: (s, n, L) => page(L, `<div class="eyebrow">${s.eyebrow}</div><h2>${s.title}</h2>
    <div style="display:flex;align-items:stretch;gap:20px;margin-top:20px">${s.steps.map(([e, h, t], i) => `${i ? `<div class="${vis(n, i + 1)}" style="align-self:center;font-size:70px;color:#6d28d9;font-weight:700">→</div>` : ''}
      <div class="card ${vis(n, i + 1)} ${now(n, i + 1)}" style="flex:1;min-height:520px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
      <div class="emoji" style="font-size:130px;line-height:1">${e}</div><div style="font-size:54px;font-weight:700;letter-spacing:.08em;color:#5b21b6;margin-top:24px">${h}</div><div style="font-size:33px;color:#44403c;margin-top:14px;line-height:1.3">${t}</div></div>`).join('')}</div>`)
};

const thumb = L => `<html><head><style>${CSS}</style></head><body><div class="glow" style="right:-100px;top:-100px"></div><div class="glow2"></div>
<div style="position:absolute;left:110px;top:110px;font-size:30px;font-weight:700;letter-spacing:.1em;color:#6d28d9">WELILE SCHOOL OF AI</div>
<div style="position:absolute;left:110px;top:230px;width:1050px"><div class="eyebrow" style="font-size:36px;letter-spacing:.12em">${L.n === 0 ? 'Welcome' : `Lesson ${L.n} · ${COURSE}`}</div>
<h1 style="font-size:${L.title.length > 34 ? 84 : L.title.length > 22 ? 100 : 120}px">${L.title}</h1><p style="font-size:40px;color:#57534e;margin-top:30px;line-height:1.3">${L.line}</p></div>
<div class="emoji" style="position:absolute;right:150px;top:230px;width:440px;height:440px;border-radius:50%;background:#ede9fe;display:flex;align-items:center;justify-content:center;font-size:160px;line-height:1">${L.icon}</div>
<div style="position:absolute;left:110px;bottom:100px;font-size:34px;font-weight:700">${COURSE}<div style="font-weight:400;color:#57534e;font-size:30px;margin-top:6px">Free course · certificate at the end</div></div>
<div style="position:absolute;right:110px;bottom:90px;display:flex;align-items:center;gap:26px"><span style="font-size:34px;color:#57534e;font-weight:600">${L.minutes} min</span>
<span style="width:116px;height:116px;border-radius:58px;background:#6d28d9;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 40px rgba(109,40,217,.35)"><span style="margin-left:10px;width:0;height:0;border-left:40px solid #fff;border-top:26px solid transparent;border-bottom:26px solid transparent"></span></span></div></body></html>`;

const b = await chromium.launch({ executablePath: process.env.CHROME, headless: true });
const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const shot = async (html, name) => { await pg.setContent(html, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(120); await pg.screenshot({ path: name, type: 'png' }); };

for (const L of LESSONS) {
  if (ONLY.length && !ONLY.includes(L.id)) continue;
  const T = JSON.parse(fs.readFileSync(`work/${L.id}.json`, 'utf8'));
  L.minutes = Math.max(1, Math.round(T.total / 60));
  const dir = `work/frames/${L.id}${THUMBS_ONLY ? '-thumb' : ''}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const entries = [];
  if (!THUMBS_ONLY)
  for (let si = 0; si < L.slides.length; si++) {
    const s = L.slides[si];
    for (let bi = 0; bi < s.beats.length; bi++) {
      const f = `${dir}/s${String(si).padStart(2, '0')}_${bi}.png`;
      await shot(R[s.type](s, bi, L), f);
      entries.push({ f, t: si === 0 && bi === 0 ? 0 : T.starts[si][bi] - (bi === 0 ? 0.35 : 0.12) });
    }
  }
  // thumbnail
  await shot(thumb(L), `${dir}/thumb.png`);
  execFileSync(FF, ['-y', '-loglevel', 'error', '-i', `${dir}/thumb.png`, '-q:v', '3', `${OUT}/thumb/${L.id}.jpg`]);
  if (THUMBS_ONLY) { console.log('thumb', L.id); continue; }
  // one encode pass: the frames as an image sequence with their own durations (concat demuxer), then the narration
  let list = '';
  entries.forEach((e, i) => {
    const end = i + 1 < entries.length ? entries[i + 1].t : T.total;
    list += `file '${e.f.split('/').pop()}'\nduration ${Math.max(0.2, end - e.t).toFixed(3)}\n`;
  });
  list += `file '${entries[entries.length - 1].f.split('/').pop()}'\n`;
  fs.writeFileSync(`${dir}/list.txt`, list);
  execFileSync(FF, ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', `${dir}/list.txt`, '-i', `work/${L.id}.wav`, '-map', '0:v', '-map', '1:a',
    '-vf', 'fps=10,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'stillimage', '-crf', '23', '-g', '100', '-c:a', 'aac', '-b:a', '96k', '-ac', '1', '-ar', '48000', '-shortest', '-movflags', '+faststart', `${OUT}/video/${L.id}.mp4`]);
  execFileSync(FF, ['-y', '-loglevel', 'error', '-i', `work/${L.id}.wav`, '-c:a', 'aac', '-b:a', '48k', '-ac', '1', '-movflags', '+faststart', `${OUT}/audio/${L.id}.m4a`]);
  console.log('done', L.id, entries.length, 'frames', T.total + 's');
}
await b.close();
