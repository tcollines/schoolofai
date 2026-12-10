#!/usr/bin/env node
// Welile School of AI - email a course certificate (PDF) to someone who completed the course in person.
//   node scripts/send-certificate.mjs [--dry] [--out <dir>]
// --dry: check each record against the live verify page, draw the certificate, send nothing (--out saves the PDFs).
// The certificate is drawn by the same code the course page uses (frontend/src/lib/certificateCanvas.ts), in headless Chrome.
// Env: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM_NAME, APP_URL, SUPABASE_URL, SUPABASE_ANON_KEY,
//      CHROME_PATH (default /usr/bin/google-chrome),
//      CERT_RECIPIENTS (JSON: [{"name","email","certId","courseTitle","issuedAt"}]; a secret, never committed)
import { mkdtemp, mkdir, writeFile, readFile, copyFile, cp } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DRY = process.argv.includes('--dry');
const outIdx = process.argv.indexOf('--out');
const OUT = outIdx > -1 ? process.argv[outIdx + 1] : '';
const env = (k, d = '') => (process.env[k] ?? d).toString().trim();
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = (env('APP_URL') || 'https://www.welileschoolofai.org').replace(/\/+$/, '');
const BRAND = 'Welile School of AI';
const VIOLET = '#491e8a', PAPER = '#faf8f5';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const first = n => { const f = String(n || '').trim().split(/\s+/)[0] || 'there'; return f.charAt(0).toUpperCase() + f.slice(1).toLowerCase(); };
const mask = e => String(e || '').replace(/^(.).*(@.*)$/, '$1***$2');
const list = JSON.parse(env('CERT_RECIPIENTS', '[]'));

// The certificate is only sent if the live verify page knows it, under the same name.
async function verified(r) {
    const url = env('SUPABASE_URL'), key = env('SUPABASE_ANON_KEY');
    if (!url || !key) throw new Error('SUPABASE_URL / SUPABASE_ANON_KEY are not set.');
    const res = await fetch(`${url}/rest/v1/rpc/verify_certificate`, { method: 'POST', headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_id: r.certId }) });
    const rows = await res.json();
    const row = Array.isArray(rows) ? rows[0] : rows;
    return !!row && row.status === 'valid' && String(row.name_on_certificate).trim() === String(r.name).trim();
}

// Bundle the site's own certificate drawing code and run it in headless Chrome to get the same PDF learners download.
async function renderAll(records) {
    const work = await mkdtemp(path.join(tmpdir(), 'cert-'));
    const lib = path.join(ROOT, 'frontend/src/lib');
    await writeFile(path.join(work, 'entry.ts'), `
import { renderCertificateCanvas } from ${JSON.stringify(path.join(lib, 'certificateCanvas'))};
import { canvasToPdfBlob } from ${JSON.stringify(path.join(lib, 'pdfDownload'))};
const b64 = async (b: Blob) => { const u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
(window as any).gen = async (d: any) => b64(await canvasToPdfBlob(await renderCertificateCanvas(d), true));
`);
    const esbuild = await import(path.join(ROOT, 'frontend/node_modules/esbuild/lib/main.js'));
    await esbuild.build({ entryPoints: [path.join(work, 'entry.ts')], bundle: true, format: 'iife', outfile: path.join(work, 'gen.js'), logLevel: 'error' });
    await cp(path.join(ROOT, 'frontend/public/cert'), path.join(work, 'cert'), { recursive: true });
    await writeFile(path.join(work, 'index.html'), '<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Chewy&display=swap" rel="stylesheet"><script src="gen.js"></script></head><body style="font-family:Chewy">.</body></html>');
    const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg' };
    const server = createServer(async (req, res) => {
        try { const f = path.join(work, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (!f.startsWith(work)) throw 0; const b = await readFile(f); res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(b); }
        catch { res.writeHead(404); res.end(); }
    });
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    const { chromium } = await import('playwright-core');
    const browser = await chromium.launch({ executablePath: env('CHROME_PATH', '/usr/bin/google-chrome'), args: ['--no-sandbox'] });
    const pdfs = [];
    try {
        const page = await browser.newPage();
        await page.goto(`http://127.0.0.1:${server.address().port}/index.html`, { waitUntil: 'load', timeout: 60000 });
        for (const r of records) {
            const b64 = await page.evaluate(d => window.gen(d), { name: r.name, issuedAt: r.issuedAt, courseTitle: r.courseTitle, certId: r.certId, verifyUrl: `${APP}/verify/${encodeURIComponent(r.certId)}` });
            pdfs.push(Buffer.from(b64, 'base64'));
        }
    } finally { await browser.close(); server.close(); }
    return pdfs;
}

function build(r) {
    const name = first(r.name);
    const verify = `${APP}/verify/${encodeURIComponent(r.certId)}`;
    const course = /^ai fundamentals/i.test(r.courseTitle || '') ? 'Fundamentals of AI' : String(r.courseTitle || '').split(':')[0].trim();
    const subject = `Congratulations ${name}: your ${course} certificate`;
    const text = [`Dear ${name},`, '',
        `Congratulations on completing the ${course} course with ${BRAND}. Your commitment and performance throughout the training were excellent, and we are proud of what you have achieved.`, '',
        'Your certificate is attached as a PDF. Anyone, an employer included, can confirm that it is genuine by scanning the QR code on it, or at:', verify, '',
        'You are welcome to add it to your LinkedIn profile and CV.', '',
        `Well done, and our best wishes for what comes next.`, '', 'Warm regards,', BRAND].join('\n');
    const html = `<!doctype html><html><body style="margin:0;padding:0;background:${PAPER};"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e7e2da;border-radius:14px;">
<tr><td style="padding:28px 28px 8px;font-family:Georgia,serif;color:${VIOLET};font-size:14px;letter-spacing:.04em;text-transform:uppercase;">${esc(BRAND)}</td></tr>
<tr><td style="padding:4px 28px 0;font-family:Georgia,serif;color:#1f1b2e;font-size:24px;line-height:1.3;">Congratulations, ${esc(name)}</td></tr>
<tr><td style="padding:12px 28px 0;font-family:Arial,Helvetica,sans-serif;color:#3b3650;font-size:16px;line-height:1.6;">
<p style="margin:0 0 12px;">Congratulations on completing the <strong>${esc(course)}</strong> course with ${esc(BRAND)}. Your commitment and performance throughout the training were excellent, and we are proud of what you have achieved.</p>
<p style="margin:0 0 12px;">Your certificate is attached as a PDF. Anyone, an employer included, can confirm that it is genuine by scanning the QR code on it, or by opening the link below. You are welcome to add it to your LinkedIn profile and CV.</p></td></tr>
<tr><td style="padding:4px 28px 6px;"><a href="${esc(verify)}" style="display:inline-block;background:${VIOLET};color:#ffffff;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;padding:12px 22px;border-radius:10px;">Verify my certificate</a></td></tr>
<tr><td style="padding:14px 28px 0;font-family:Arial,Helvetica,sans-serif;color:#3b3650;font-size:16px;line-height:1.6;">Well done, and our best wishes for what comes next.<br><br>Warm regards,<br><strong>${esc(BRAND)}</strong></td></tr>
<tr><td style="padding:18px 28px 26px;font-family:Arial,Helvetica,sans-serif;color:#6b6580;font-size:12px;line-height:1.6;">Certificate ID ${esc(r.certId)}</td></tr>
</table></td></tr></table></body></html>`;
    return { subject, text, html };
}

async function main() {
    console.log(`${list.length} recipient(s).`);
    if (!list.length) throw new Error('CERT_RECIPIENTS is empty.');
    for (const r of list) {
        if (!r.name || !r.email || !r.certId || !r.issuedAt) throw new Error('Each record needs name, email, certId, issuedAt.');
        if (!(await verified(r))) throw new Error(`Certificate ${r.certId} is not valid for that name on the live verify service. Nothing sent.`);
        console.log('verified', r.certId, first(r.name), mask(r.email));
    }
    const pdfs = await renderAll(list);
    pdfs.forEach((p, i) => console.log(`drawn ${list[i].certId}: ${(p.length / 1024).toFixed(0)} KB`));
    if (OUT) { await mkdir(OUT, { recursive: true }); for (let i = 0; i < list.length; i++) await writeFile(path.join(OUT, `Welile-Certificate-${list[i].certId}.pdf`), pdfs[i]); }
    if (DRY) { console.log('[dry] nothing sent.'); return; }
    if (!(env('SMTP_HOST') && env('SMTP_USER') && env('SMTP_PASS'))) throw new Error('SMTP settings are not all set.');
    const nodemailer = (await import('nodemailer')).default;
    const port = Number(env('SMTP_PORT', '587'));
    const tx = nodemailer.createTransport({ host: env('SMTP_HOST'), port, secure: port === 465, auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') } });
    const fromName = env('SMTP_FROM_NAME', BRAND).replace(/"/g, '');
    let sent = 0, failed = 0;
    for (let i = 0; i < list.length; i++) {
        const r = list[i];
        try {
            const m = build(r);
            await tx.sendMail({ from: `"${fromName}" <${env('SMTP_USER')}>`, to: r.email, subject: m.subject, text: m.text, html: m.html,
                attachments: [{ filename: `Welile-Certificate-${String(r.name).replace(/[^\w.-]+/g, '-')}.pdf`, content: pdfs[i], contentType: 'application/pdf' }] });
            sent++; console.log('sent', mask(r.email));
        } catch (e) { failed++; console.log('FAILED', mask(r.email), e.message); }
        await new Promise(res => setTimeout(res, 300));
    }
    console.log(`Done. sent=${sent} failed=${failed}`);
    if (failed) process.exit(1);
}
main().catch(e => { console.error('Run failed:', e.message); process.exit(1); });
