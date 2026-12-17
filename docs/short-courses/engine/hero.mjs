// Feature images for the short courses (front page showcase, course cards): frontend/public/hero/<slug>.png (then webp)
// usage: CHROME=<chrome> node hero.mjs <outDir>
import { chromium } from 'playwright-core';
const OUT = process.argv[2];
const SCENES = {
  'chatgpt-essentials': { bg: ['#ecfdf5', '#a7f3d0', '#10b981'], app: 'ChatGPT', dot: '#10a37f',
    chat: [['me', 'Write a polite reminder to a customer who owes 150,000'], ['ai', 'Hello Mr Okello, I hope you are well. A gentle reminder about...'], ['me', 'Make it shorter, for WhatsApp'], ['ai', 'Done ✓ Want a Luganda version too?']],
    props: [['📝', 70, 120, 140, -10], ['💡', 960, 110, 150, 8], ['📊', 980, 600, 140, -6], ['✉️', 90, 620, 130, 12]] },
  'meta-ai': { bg: ['#eff6ff', '#c7d2fe', '#6366f1'], app: 'Meta AI', dot: 'linear-gradient(135deg,#0ea5e9,#a855f7,#ec4899)',
    chat: [['me', '@Meta AI ideas for my juice stall poster'], ['ai', 'Here are 3 ideas: “Fresh every morning”, ...'], ['me', 'Imagine a bright juice stall at sunrise'], ['img', '🍹🌅']],
    props: [['💬', 80, 110, 140, -8], ['📸', 960, 120, 140, 10], ['🎨', 980, 610, 140, -6], ['👍', 90, 620, 130, 8]] },
  'digital-marketing': { bg: ['#fff7ed', '#fed7aa', '#f97316'], app: 'Mama Joy Fashions', dot: '#25d366',
    chat: [['ai', 'New stock in! Kitenge dresses from 45,000 🎉'], ['me', 'Do you deliver to Ntinda?'], ['ai', 'Yes! Same day, 5,000. Which size?'], ['me', 'Medium please 🙏']],
    props: [['📈', 70, 110, 150, -8], ['🛍️', 960, 110, 150, 8], ['📣', 990, 600, 140, -10], ['⭐', 90, 620, 130, 10]] },
  'stay-safe-online': { bg: ['#f0fdfa', '#99f6e4', '#0d9488'], app: 'Messages', dot: '#ef4444',
    chat: [['ai', 'URGENT: You have received 850,000 by mistake. Send it back now or your line is blocked'], ['flag', '⚠️ Stop. Check your real balance. Call the official number.'], ['me', 'Balance checked. No money came in. Blocked and reported 🚫'], ['ok', '✓ You stayed safe']],
    props: [['🛡️', 70, 110, 160, -8], ['🔒', 970, 110, 140, 8], ['🕵️', 980, 600, 140, -6], ['📵', 90, 620, 130, 10]] },
  'get-hired-with-ai': { bg: ['#f5f3ff', '#ddd6fe', '#7c3aed'], app: 'Career coach', dot: '#7c3aed',
    chat: [['ai', 'Tell me about a time you solved a problem at work.'], ['me', 'During the Christmas rush, customers waited too long...'], ['ai', 'Great STAR answer! Add a number to your result.'], ['ok', '✓ CV ready · Cover letter ready']],
    props: [['📄', 70, 110, 150, -8], ['💼', 960, 110, 150, 8], ['🤝', 980, 600, 140, -6], ['🎓', 90, 620, 130, 10]] },
  'study-smarter-with-ai': { bg: ['#eef2ff', '#c7d2fe', '#4f46e5'], app: 'Study partner', dot: '#4f46e5',
    chat: [['me', 'I am in Senior 3. Quiz me on cell division, one question at a time'], ['ai', 'Question 1: What happens to the chromosomes in mitosis?'], ['me', 'They are copied, then split into two new cells'], ['ok', '✓ Correct! 7 of 10 · 3 cards to practise again']],
    props: [['📚', 70, 110, 150, -8], ['🧠', 960, 110, 150, 8], ['🗂️', 980, 600, 140, -6], ['✏️', 90, 620, 130, 10]] },
  'small-business-with-ai': { bg: ['#fefce8', '#fde68a', '#ca8a04'], app: 'Business coach', dot: '#ca8a04',
    chat: [['me', 'Chapati costs me 600 to make. I sell at 1,000. Rent is 300,000 a month'], ['ai', 'Profit is 400 per chapati. Break-even: 750 chapatis a month, about 25 a day.'], ['me', 'This week: sales 210,000, costs 150,000'], ['ok', '✓ Weekly profit 60,000']],
    props: [['🏪', 70, 110, 150, -8], ['🧮', 960, 110, 150, 8], ['📒', 980, 600, 140, -6], ['🛒', 90, 620, 130, 10]] },
  'ai-for-teachers': { bg: ['#fff1f2', '#fecdd3', '#e11d48'], app: 'Teaching assistant', dot: '#e11d48',
    chat: [['me', 'Plan a 40 minute P6 lesson on the water cycle. 60 learners, board only'], ['ai', 'Objectives, two group activities, and a 3 question check.'], ['me', 'Add a marking guide'], ['ok', '✓ Lesson plan ready · checked by teacher']],
    props: [['🍎', 70, 110, 150, -8], ['📘', 960, 110, 150, 8], ['✏️', 980, 600, 140, -6], ['🎓', 90, 620, 130, 10]] },
  'farming-with-ai': { bg: ['#f7fee7', '#d9f99d', '#65a30d'], app: 'Farm helper', dot: '#65a30d',
    chat: [['me', 'Half an acre of beans near Gulu. Rains start in April'], ['ai', 'Here is a month by month plan and a cost list.'], ['me', 'Write a selling message for 100 kg'], ['ok', '✓ Season plan · Records · Message ready']],
    props: [['🌱', 70, 110, 150, -8], ['🌽', 960, 110, 150, 8], ['🧺', 980, 600, 140, -6], ['🌦️', 90, 620, 130, 10]] },
  'family-money-and-savings': { bg: ['#ecfeff', '#a5f3fc', '#0891b2'], app: 'Money helper', dot: '#0891b2',
    chat: [['me', 'School fees of 600,000 are due in 6 months'], ['ai', 'Set aside 100,000 each month.'], ['me', 'Total our group savings for this meeting'], ['ok', '✓ Book matches cash: 250,000']],
    props: [['💰', 70, 110, 150, -8], ['🏺', 960, 110, 150, 8], ['📒', 980, 600, 140, -6], ['🤝', 90, 620, 130, 10]] },
  'office-skills-with-ai': { bg: ['#f8fafc', '#cbd5e1', '#475569'], app: 'Office helper', dot: '#475569',
    chat: [['me', 'Make this email polite and clear. Keep my facts'], ['ai', 'Subject: March sales report. Good morning...'], ['me', 'What formula totals column E?'], ['ai', '=SUM(E2:E20)']],
    props: [['✉️', 70, 110, 150, -8], ['📄', 960, 110, 150, 8], ['📊', 980, 600, 140, -6], ['🗂️', 90, 620, 130, 10]] },
  'short-videos-with-ai': { bg: ['#fdf4ff', '#f5d0fe', '#c026d3'], app: 'Video planner', dot: '#c026d3',
    chat: [['me', 'Five honest hooks for a video about storing beans'], ['ai', '1. Weevils in your beans? Try this before you store them.'], ['me', 'Write it as a 30 second script'], ['ok', '✓ Script and shot list ready']],
    props: [['🎬', 70, 110, 150, -8], ['📱', 960, 110, 150, 8], ['✂️', 980, 600, 140, -6], ['💡', 90, 620, 130, 10]] },
  'smartphone-skills': { bg: ['#eff6ff', '#bfdbfe', '#2563eb'], app: 'Phone helper', dot: '#2563eb',
    chat: [['me', 'My phone storage is full. What can I clear safely?'], ['ai', 'Start with old WhatsApp videos and duplicate photos. Here is how...'], ['me', 'How do I back up my contacts?'], ['ok', '✓ 2.4 GB freed · Contacts backed up']],
    props: [['📱', 70, 110, 150, -8], ['🔋', 960, 110, 150, 8], ['📶', 980, 600, 140, -6], ['🔒', 90, 620, 130, 10]] },
  'healthy-family-with-ai': { bg: ['#f0fdf4', '#bbf7d0', '#16a34a'], app: 'Health info helper', dot: '#16a34a',
    chat: [['me', 'Ideas for cheap, healthy breakfasts for my children'], ['ai', 'Millet porridge with groundnut paste, eggs, bananas... '], ['me', 'My baby has a high fever'], ['flag', '⚠️ Please go to a health worker now. AI is not a doctor.']],
    props: [['🥗', 70, 110, 150, -8], ['💧', 960, 110, 150, 8], ['🩺', 980, 600, 140, -6], ['🏃', 90, 620, 130, 10]] },
  'ai-for-parents': { bg: ['#fff7ed', '#fed7aa', '#ea580c'], app: 'Parent helper', dot: '#ea580c',
    chat: [['me', 'Explain fractions to my P4 child using food'], ['ai', 'Cut a chapati into 4 equal pieces. Each piece is one quarter...'], ['me', 'Set up safe screen time rules for a 10 year old'], ['ok', '✓ Family phone rules ready']],
    props: [['👨‍👩‍👧', 70, 110, 150, -8], ['📚', 960, 110, 150, 8], ['🛡️', 980, 600, 140, -6], ['❤️', 90, 620, 130, 10]] },
  'letters-forms-and-contracts': { bg: ['#f8fafc', '#e2e8f0', '#334155'], app: 'Letter helper', dot: '#334155',
    chat: [['me', 'Write a polite letter to my landlord about a leaking roof'], ['ai', 'Dear Mr Kato, I am writing about the roof in house 12...'], ['me', 'Explain this clause in simple words'], ['flag', '⚠️ Key points explained · Ask a lawyer before signing']],
    props: [['✉️', 70, 110, 150, -8], ['📝', 960, 110, 150, 8], ['📋', 980, 600, 140, -6], ['🖊️', 90, 620, 130, 10]] },
  'essays-and-research': { bg: ['#faf5ff', '#e9d5ff', '#9333ea'], app: 'Research partner', dot: '#9333ea',
    chat: [['me', 'Help me plan an essay on climate change in Uganda'], ['ai', 'Here is an outline. Now find two sources to check each point.'], ['me', 'Is my thesis clear?'], ['ok', '✓ Outline · Sources checked · My own words']],
    props: [['📖', 70, 110, 150, -8], ['🔎', 960, 110, 150, 8], ['🧾', 980, 600, 140, -6], ['✍️', 90, 620, 130, 10]] },
  'learn-languages-with-ai': { bg: ['#fefce8', '#fef08a', '#ca8a04'], app: 'Language partner', dot: '#ca8a04',
    chat: [['me', 'Let us practise ordering food in French. Correct me gently'], ['ai', 'Bonjour! Qu’est-ce que vous voulez manger ?'], ['me', 'Je veux un chapati, s’il vous plaît'], ['ok', '✓ Great! 10 new words today']],
    props: [['🗣️', 70, 110, 150, -8], ['🌍', 960, 110, 150, 8], ['🎧', 980, 600, 140, -6], ['💬', 90, 620, 130, 10]] },
  'presentations-with-ai': { bg: ['#eef2ff', '#c7d2fe', '#4338ca'], app: 'Talk coach', dot: '#4338ca',
    chat: [['me', 'Outline a 5 minute talk on saving for our group'], ['ai', 'Story, three points, one ask. Here are 6 simple slides...'], ['me', 'Give me tips for my nerves'], ['ok', '✓ Slides ready · Practised 3 times']],
    props: [['🎤', 70, 110, 150, -8], ['📊', 960, 110, 150, 8], ['👏', 980, 600, 140, -6], ['💡', 90, 620, 130, 10]] },
  'business-plan-and-pitch': { bg: ['#ecfdf5', '#a7f3d0', '#059669'], app: 'Plan coach', dot: '#059669',
    chat: [['me', 'Help me plan a juice business in Mbarara'], ['ai', 'Customers, costs, prices and a 12 month money plan...'], ['me', 'Make it a 3 minute pitch'], ['ok', '✓ One-page plan · Pitch ready']],
    props: [['🚀', 70, 110, 150, -8], ['📈', 960, 110, 150, 8], ['💼', 980, 600, 140, -6], ['🧮', 90, 620, 130, 10]] },
  'customer-service-with-ai': { bg: ['#fdf2f8', '#fbcfe8', '#db2777'], app: 'Step Up Shoes', dot: '#25d366',
    chat: [['me', 'Hello, do you have the black sandals in size 39?'], ['ai', 'Hello Grace, thank you! Yes, size 39 is in stock at 45,000. Shall I keep a pair?'], ['me', 'Yes please 🙏'], ['ok', '✓ Happy customer · Reply in 2 minutes']],
    props: [['😊', 70, 110, 150, -8], ['💬', 960, 110, 150, 8], ['⭐', 980, 600, 140, -6], ['🤝', 90, 620, 130, 10]] },
  'earn-with-ai': { bg: ['#f0fdfa', '#99f6e4', '#0f766e'], app: 'Side job planner', dot: '#0f766e',
    chat: [['me', 'I write well and speak Luganda. What honest services can I offer?'], ['ai', 'CVs, letters, translation and shop posters. Start with one...'], ['me', 'Write my offer: CVs, 15,000, 2 days'], ['ok', '✓ First client paid · Deposit confirmed']],
    props: [['💰', 70, 110, 150, -8], ['📝', 960, 110, 150, 8], ['🎨', 980, 600, 140, -6], ['🎓', 90, 620, 130, 10]] }
};
const page = (s) => `<html><head><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:896px;overflow:hidden;font-family:'DM Sans',-apple-system,sans-serif;position:relative;
background:radial-gradient(circle at 80% 15%,${s.bg[1]} 0,rgba(255,255,255,0) 40%),radial-gradient(circle at 15% 90%,${s.bg[1]} 0,rgba(255,255,255,0) 45%),linear-gradient(160deg,${s.bg[0]} 0%,${s.bg[1]} 100%)}
.ring{position:absolute;border-radius:50%;border:2px solid ${s.bg[2]};opacity:.18}
.e{font-family:'Apple Color Emoji',sans-serif;position:absolute;line-height:1;filter:drop-shadow(0 14px 18px rgba(0,0,0,.15))}
.phone{position:absolute;left:340px;top:60px;width:520px;height:900px;border-radius:64px;background:#111827;padding:18px;box-shadow:0 40px 80px rgba(0,0,0,.25)}
.scr{width:100%;height:100%;border-radius:48px;background:#f8fafc;overflow:hidden}
.top{height:120px;background:#fff;display:flex;align-items:center;gap:18px;padding:40px 30px 0;border-bottom:1px solid #e5e7eb}
.av{width:56px;height:56px;border-radius:50%;background:${s.dot}}
.top b{font-size:28px;color:#111827}
.msgs{padding:26px 24px;display:flex;flex-direction:column;gap:18px}
.m{max-width:82%;padding:18px 22px;border-radius:26px;font-size:25px;line-height:1.35;color:#111827;box-shadow:0 2px 6px rgba(0,0,0,.06)}
.me{align-self:flex-end;background:${s.bg[2]};color:#fff;border-bottom-right-radius:8px}
.ai{align-self:flex-start;background:#fff;border-bottom-left-radius:8px}
.flag{align-self:flex-start;background:#fef3c7;color:#78350f;border-bottom-left-radius:8px}
.ok{align-self:center;background:#dcfce7;color:#166534;font-weight:700}
.img{align-self:flex-start;background:linear-gradient(160deg,#fde68a,#f97316);font-size:110px;padding:30px 60px;font-family:'Apple Color Emoji'}
</style></head><body>
<div class="ring" style="left:-120px;top:-160px;width:600px;height:600px"></div>
<div class="ring" style="right:-200px;bottom:-260px;width:760px;height:760px"></div>
<div class="phone"><div class="scr"><div class="top"><span class="av"></span><b>${s.app}</b></div><div class="msgs">
${s.chat.map(([k, t]) => `<div class="m ${k}">${t}</div>`).join('')}
</div></div></div>
${s.props.map(([e, x, y, sz, r]) => `<div class="e" style="left:${x}px;top:${y}px;font-size:${sz}px;transform:rotate(${r}deg)">${e}</div>`).join('')}
</body></html>`;
const b = await chromium.launch({ executablePath: process.env.CHROME, headless: true });
const p = await b.newPage({ viewport: { width: 1200, height: 896 } });
const ONLY = process.argv.slice(3);
for (const [slug, s] of Object.entries(SCENES).filter(([k]) => !ONLY.length || ONLY.includes(k))) {
  await p.setContent(page(s)); await p.waitForTimeout(300);
  await p.screenshot({ path: `${OUT}/${slug}.png` });
  console.log('hero', slug);
}
await b.close();
