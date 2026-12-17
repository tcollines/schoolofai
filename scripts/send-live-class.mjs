#!/usr/bin/env node
// Welile School of AI - live masterclass emails, two modes:
//   MODE=invite : invite AI Fundamentals learners who have not gone past Module 1 (RPC live_invite_due)
//   MODE=exam   : after class, send the exam link to everyone recorded as attending (RPC live_attendees_due)
//   node scripts/send-live-class.mjs [--dry]
// Env: MODE, SESSION_ID, REMINDER_SECRET, SUPABASE_URL, SUPABASE_ANON_KEY, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM_NAME, APP_URL, MAX_SEND
// Each person gets each email once (logged in announcement_log under the key). Never prints full addresses (public repo logs).

const DRY = process.argv.includes('--dry');
const env = (k, d = '') => (process.env[k] ?? d).toString().trim();
const MODE = env('MODE', 'invite');
const SUPABASE_URL = env('SUPABASE_URL').replace(/\/+$/, '');
const ANON = env('SUPABASE_ANON_KEY');
const SECRET = env('REMINDER_SECRET');
const SESSION_ID = env('SESSION_ID', 'd905ff9e-0663-417a-bc66-d096f9265a32');
const KEY = `${MODE === 'exam' ? 'live-exam' : 'live-invite'}-${SESSION_ID.slice(0, 8)}`;
const MAX_SEND = Math.max(1, Number(env('MAX_SEND', '450')) || 450);
const APP = (env('APP_URL') || 'https://www.welileschoolofai.org').replace(/\/+$/, '');
const EXAM_URL = `${APP}/exam/ai-fundamentals-exam`;
const IMAGE = `${APP}/email/ai-in-80-minutes.jpg`;
const BRAND = 'Welile School of AI';
const VIOLET = '#6d28d9';
const PAPER = '#faf8f5';
const log = (...a) => console.log(new Date().toISOString(), ...a);
if (!['invite', 'exam'].includes(MODE)) { console.error('MODE must be invite or exam.'); process.exit(1); }
const PREVIEW = env('PREVIEW_FILE');
if (!PREVIEW && (!SUPABASE_URL || !ANON || !SECRET)) { console.error('Missing SUPABASE_URL, SUPABASE_ANON_KEY or REMINDER_SECRET.'); process.exit(1); }

async function rpc(name, body) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const text = await res.text();
    if (!res.ok) throw new Error(`${name} failed (${res.status}): ${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : null;
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const firstName = n => { const f = String(n || '').trim().split(/\s+/)[0] || 'there'; return f.charAt(0).toUpperCase() + f.slice(1).toLowerCase(); };
const maskEmail = e => String(e || '').replace(/^(.).*(@.*)$/, '$1***$2');
// Tracked link: records the learner as joining (admin > Free Course > Export attendance), then opens Google Meet.
const joinUrl = r => `${APP}/live/join/${SESSION_ID}?u=${encodeURIComponent(r.user_id)}&src=invite`;

function shell({ preheader, heading, name, body, button, buttonUrl, after, footer, image }) {
    return `<!doctype html><html><body style="margin:0;padding:0;background:${PAPER};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e7e2da;border-radius:14px;overflow:hidden;">
${image ? `<tr><td><a href="${esc(buttonUrl)}"><img src="${esc(image)}" width="600" alt="AI in 80 Minutes: live masterclass, Friday 18 December, 2:00 pm EAT" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></a></td></tr>` : ''}
<tr><td style="padding:26px 28px 6px;font-family:Georgia,serif;color:${VIOLET};font-size:13px;letter-spacing:.06em;text-transform:uppercase;">${esc(BRAND)}</td></tr>
<tr><td style="padding:2px 28px 0;font-family:Georgia,serif;color:#1f1b2e;font-size:26px;line-height:1.25;">${esc(heading)}</td></tr>
<tr><td style="padding:14px 28px 0;font-family:Arial,Helvetica,sans-serif;color:#3b3650;font-size:16px;line-height:1.6;"><p style="margin:0 0 12px;">Hello ${esc(name)},</p>${body}</td></tr>
<tr><td style="padding:6px 28px 8px;"><a href="${esc(buttonUrl)}" style="display:inline-block;background:${VIOLET};color:#ffffff;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:bold;padding:14px 26px;border-radius:10px;">${esc(button)}</a></td></tr>
<tr><td style="padding:8px 28px 0;font-family:Arial,Helvetica,sans-serif;color:#6b6580;font-size:13px;line-height:1.6;">${after}</td></tr>
<tr><td style="padding:18px 28px 26px;font-family:Arial,Helvetica,sans-serif;color:#8a849a;font-size:12px;line-height:1.6;">${esc(footer)}</td></tr>
</table></td></tr></table></body></html>`;
}
const P = s => `<p style="margin:0 0 12px;">${s}</p>`;

function inviteEmail(r) {
    const name = firstName(r.name);
    const join = joinUrl(r);
    const subject = 'Tomorrow, 2 pm: AI in 80 Minutes, the AI Fundamentals Live Masterclass (free)';
    const learn = ['What AI really is, in plain words', 'How to ask it clearly so it gives you useful answers', 'How to put it to work on real tasks: ideas, drafts, summaries and simple automation', 'How to catch its mistakes and check facts', 'How to keep your information safe and use AI fairly'];
    const footer = 'You are receiving this because you registered for the free AI Fundamentals course. You can turn off class emails in the course, on the Live classes page.';
    const text = [
        `Hello ${name},`, '',
        'You started our free AI Fundamentals course. Tomorrow we teach the whole course in one live lesson.', '',
        'AI in 80 Minutes: The AI Fundamentals Live Masterclass',
        'Friday 18 December 2026, 2:00 to 3:20 pm East Africa Time, on Google Meet', '',
        'You will learn:', ...learn.map(l => `- ${l}`), '',
        'Everyone who attends gets the final assessment link after the class. Pass it and you earn your free AI Fundamentals certificate.', '',
        `Join the class: ${join}`, '',
        'Please use this link (it records your attendance), join from a phone or laptop, and have a chatbot such as ChatGPT or Gemini open.', '',
        'See you tomorrow,', BRAND, '', footer
    ].join('\n');
    const html = shell({
        preheader: 'Friday 18 December, 2:00 pm EAT. Attend, take the exam, earn your certificate.',
        heading: 'AI in 80 Minutes: the whole course, live',
        name,
        body: P('You started our free AI Fundamentals course. Tomorrow we teach <strong>the whole course in one live lesson</strong>, so you can catch up and finish.')
            + `<p style="margin:0 0 14px;padding:14px 16px;background:${PAPER};border-radius:10px;border-left:4px solid ${VIOLET};"><strong>AI in 80 Minutes: The AI Fundamentals Live Masterclass</strong><br>Friday 18 December 2026<br>2:00 to 3:20 pm East Africa Time, on Google Meet</p>`
            + P('<strong>You will learn:</strong>')
            + `<ul style="margin:0 0 14px;padding-left:20px;">${learn.map(l => `<li style="margin:0 0 6px;">${esc(l)}</li>`).join('')}</ul>`
            + P('Everyone who attends gets the <strong>final assessment link</strong> after the class. Pass it and you earn your free AI Fundamentals certificate.'),
        button: 'Join the class tomorrow at 2 pm',
        buttonUrl: join,
        after: 'Please join with this button: it records your attendance so we can send you the exam. Use a phone or laptop, and have a chatbot such as ChatGPT or Gemini open.',
        footer,
        image: IMAGE
    });
    return { subject, text, html };
}

function examEmail(r) {
    const name = firstName(r.name);
    const subject = 'Thank you for attending: your AI Fundamentals exam link';
    const footer = 'You are receiving this because you joined the AI in 80 Minutes live class from Welile School of AI.';
    const text = [
        `Hello ${name},`, '',
        'Thank you for joining AI in 80 Minutes today. You can now take the AI Fundamentals exam.', '',
        `Take the exam: ${EXAM_URL}`, '',
        'Write your full name exactly as you want it on your certificate. You have 45 minutes. Pass it and you earn your AI Fundamentals certificate from Welile School of AI.', '',
        'Well done,', BRAND, '', footer
    ].join('\n');
    const html = shell({
        preheader: 'Take the AI Fundamentals exam and earn your certificate.',
        heading: 'Thank you for attending. Your exam is ready.',
        name,
        body: P('Thank you for joining <strong>AI in 80 Minutes</strong> today. You can now take the AI Fundamentals exam.')
            + P('Write your full name exactly as you want it on your certificate. You have 45 minutes. Pass it and you earn your AI Fundamentals certificate from Welile School of AI.'),
        button: 'Take the exam',
        buttonUrl: EXAM_URL,
        after: `If the button does not work, copy this link: ${esc(EXAM_URL)}`,
        footer,
        image: null
    });
    return { subject, text, html };
}

async function main() {
    log(DRY ? `DRY RUN (${MODE}): nothing will be sent or recorded.` : `Starting ${MODE} run (${KEY}).`);
    const due = (MODE === 'exam'
        ? await rpc('live_attendees_due', { p_secret: SECRET, p_key: KEY, p_session: SESSION_ID })
        : await rpc('live_invite_due', { p_secret: SECRET, p_key: KEY })) || [];
    log(`${due.length} recipient(s) due. This run sends at most ${MAX_SEND}.`);
    if (!due.length) return;
    if (DRY) { due.slice(0, 5).forEach(r => log('[dry] e.g.', maskEmail(r.email))); return; }
    if (!(env('SMTP_HOST') && env('SMTP_USER') && env('SMTP_PASS'))) throw new Error('SMTP settings are not all set.');
    const nodemailer = (await import('nodemailer')).default;
    const port = Number(env('SMTP_PORT', '587'));
    // One login, one connection, gentle pace: Gmail refused logins on 16 Dec when each message opened its own.
    const tx = nodemailer.createTransport({ pool: true, maxConnections: 1, maxMessages: Infinity, rateDelta: 60000, rateLimit: 40, host: env('SMTP_HOST'), port, secure: port === 465, auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') } });
    const fromName = env('SMTP_FROM_NAME', BRAND).replace(/"/g, '');
    const results = []; let sent = 0, failed = 0, streak = 0;
    const flush = async () => { if (!results.length) return; try { await rpc('announcement_mark', { p_secret: SECRET, p_key: KEY, p_rows: results.splice(0, results.length) }); } catch (e) { log('WARNING: could not record results:', e.message); } };
    for (const r of due.slice(0, MAX_SEND)) {
        try {
            const m = MODE === 'exam' ? examEmail(r) : inviteEmail(r);
            await tx.sendMail({ from: `"${fromName}" <${env('SMTP_USER')}>`, to: r.email, subject: m.subject, text: m.text, html: m.html });
            sent++; streak = 0; results.push({ user_id: r.user_id, status: 'sent' });
        } catch (e) {
            failed++; streak++; results.push({ user_id: r.user_id, status: 'failed' }); log('FAILED ->', maskEmail(r.email), '-', e.message);
            // Gmail daily limit or block: stop instead of burning the rest (they stay due for the next run).
            if (streak >= 5 || /limit|quota|too many|550 5\.4\.5|454/i.test(e.message)) { log('Stopping: the mail server is refusing messages.'); break; }
        }
        if (results.length >= 25) await flush();
        if ((sent + failed) % 50 === 0) log(`progress sent=${sent} failed=${failed}`);
    }
    await flush();
    tx.close();
    log(`Done. sent=${sent} failed=${failed} remaining=${Math.max(0, due.length - sent - failed)}`);
}
if (PREVIEW) { const fs = await import('node:fs'); const r = { user_id: '00000000-0000-0000-0000-000000000000', email: 'x@example.com', name: 'Sarah Namubiru' }; const m = MODE === 'exam' ? examEmail(r) : inviteEmail(r); fs.writeFileSync(PREVIEW, m.html); console.log(m.subject); process.exit(0); }
main().catch(e => { console.error('Run failed:', e.message); process.exit(1); });
