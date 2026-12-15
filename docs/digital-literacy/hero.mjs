// Feature image for the Digital Literacy course (front page showcase, course cards): frontend/public/hero/digital-literacy.webp
// usage: CHROME=<chrome> node hero.mjs <out.png>
import { chromium } from 'playwright-core';
const out = process.argv[2];
const html = `<html><head><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:896px;overflow:hidden;font-family:'DM Sans',-apple-system,sans-serif;
background:radial-gradient(circle at 78% 18%,#fde68a 0,#fbbf24 9%,rgba(251,191,36,0) 30%),linear-gradient(160deg,#fff7e6 0%,#fde9c9 45%,#f4d4a6 100%);position:relative}
.e{font-family:'Apple Color Emoji',sans-serif;position:absolute;line-height:1}
.wall{position:absolute;left:0;right:0;top:0;height:560px;background:linear-gradient(180deg,#f8e7c8 0%,#f3dcb5 100%)}
.board{position:absolute;left:70px;top:70px;width:470px;height:300px;background:#1f5135;border:14px solid #8b5a2b;border-radius:10px;box-shadow:0 14px 30px rgba(0,0,0,.18)}
.board p{color:#f1f5f9;font-family:'Chalkboard SE','Comic Sans MS',sans-serif;font-size:34px;margin:30px 0 0 34px;line-height:1.5;opacity:.92}
.window{position:absolute;right:70px;top:60px;width:360px;height:330px;border:12px solid #8b5a2b;border-radius:8px;background:linear-gradient(180deg,#bae6fd 0%,#e0f2fe 60%,#86efac 61%,#4ade80 100%)}
.window:after{content:'';position:absolute;left:50%;top:0;bottom:0;width:10px;background:#8b5a2b}
.desk{position:absolute;left:0;right:0;top:560px;bottom:0;background:linear-gradient(180deg,#b7793f 0%,#9a6233 100%)}
.desk:before{content:'';position:absolute;left:0;right:0;top:0;height:16px;background:#c98b4e}
.laptop{position:absolute;left:264px;top:215px;width:600px;transform:scale(1.12);transform-origin:top left}
.screen{width:560px;height:360px;background:#1c1917;border-radius:22px 22px 0 0;padding:18px}
.inner{width:100%;height:100%;border-radius:8px;background:linear-gradient(160deg,#faf8f5,#ede9fe);position:relative;overflow:hidden}
.inner h3{position:absolute;left:30px;top:26px;font-size:38px;color:#4c1d95;font-family:Georgia,serif}
.inner .ic{position:absolute;top:110px;display:flex;gap:26px;left:30px}
.inner .ic span{width:96px;height:96px;border-radius:22px;background:#fff;box-shadow:0 6px 16px rgba(76,29,149,.15);display:flex;align-items:center;justify-content:center;font-size:56px;font-family:'Apple Color Emoji'}
.inner .bar{position:absolute;left:30px;right:30px;bottom:34px;height:22px;border-radius:11px;background:#ddd6fe}
.inner .bar i{display:block;width:62%;height:100%;border-radius:11px;background:#6d28d9}
.base{width:640px;height:30px;margin-left:-40px;background:linear-gradient(180deg,#d6d3d1,#a8a29e);border-radius:0 0 26px 26px}
</style></head><body>
<div class="wall"></div>
<div class="board"><p>Digital Literacy<br>In → Think → Out<br>Stop · Think · Tell</p></div>
<div class="window"></div>
<div class="desk"></div>
<div class="laptop"><div class="screen"><div class="inner"><h3>Hello, Amina!</h3>
<div class="ic"><span>🖥️</span><span>📁</span><span>🌍</span><span>🤖</span></div><div class="bar"><i></i></div></div></div><div class="base"></div></div>
<div class="e" style="left:120px;top:640px;font-size:150px;transform:rotate(-10deg)">📒</div>
<div class="e" style="left:300px;top:700px;font-size:120px;transform:rotate(-30deg)">✏️</div>
<div class="e" style="left:960px;top:620px;font-size:150px;transform:rotate(8deg)">📱</div>
<div class="e" style="left:840px;top:700px;font-size:110px">🖱️</div>
</body></html>`;
const b = await chromium.launch({ executablePath: process.env.CHROME, headless: true });
const p = await b.newPage({ viewport: { width: 1200, height: 896 } });
await p.setContent(html); await p.waitForTimeout(400);
await p.screenshot({ path: out }); await b.close();
