// Reads photos of the agents' paper registration forms and returns the people on them (name, phone, smartphone tick).
// Nothing is saved here: the agent checks the rows on screen and saves them with op_import, as with an uploaded sheet.
// The photos are not stored. Needs the secret GEMINI_API_KEY (supabase secrets set GEMINI_API_KEY=...).
import { createClient } from 'npm:@supabase/supabase-js@2';
import { SCAN_PROMPT, SCAN_SCHEMA, cleanPeople } from './scan.ts';

// Tried in order: the current Flash model, then the lighter one when the first is busy or slow.
const MODELS = (Deno.env.get('SCAN_MODELS') || 'gemini-flash-latest,gemini-flash-lite-latest').split(',').map(m => m.trim()).filter(Boolean);
const TIMEOUT_MS = 60_000;
const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
    if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
    const auth = req.headers.get('Authorization') || '';
    if (!auth.startsWith('Bearer ')) return json({ error: 'Please sign in again.' }, 401);

    let body: { images?: { mime?: string; data?: string }[]; for_staff?: string };
    try { body = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }
    const images = (body.images || []).filter(i => i && typeof i.data === 'string' && /^image\/(jpeg|png|webp|heic|heif)$/.test(i.mime || ''));
    if (!images.length) return json({ error: 'Add at least one photo of a form.' }, 400);
    if (images.length > 8) return json({ error: 'Send at most 8 photos at a time.' }, 400);
    if (images.some(i => i.data!.length > 7_000_000)) return json({ error: 'One photo is too large. Take it again a little further away.' }, 400);

    // Only agents, with a daily limit (checked with the agent's own sign-in)
    const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } });
    // for_staff: the Marketing desk scanning for a chosen agent (sa_scan_quota checks the desk may do so)
    const forStaff = typeof body.for_staff === 'string' && /^[0-9a-f-]{36}$/i.test(body.for_staff) ? body.for_staff : null;
    const { data: quota, error: qErr } = forStaff
        ? await sb.rpc('sa_scan_quota', { p_staff: forStaff, p_images: images.length })
        : await sb.rpc('op_scan_quota', { p_images: images.length });
    if (qErr) return json({ error: forStaff && /Marketing|agent/i.test(qErr.message) ? qErr.message : 'Please sign in again.' }, forStaff ? 403 : 401);
    if (!quota?.ok) return json({ error: quota?.message || 'Not allowed.' }, 403);

    const key = Deno.env.get('GEMINI_API_KEY');
    if (!key) return json({ error: 'Form scanning is not switched on yet.' }, 503);
    const parts: unknown[] = [{ text: SCAN_PROMPT }];
    images.forEach((im, i) => { parts.push({ text: `Photo ${i + 1}:` }); parts.push({ inline_data: { mime_type: im.mime, data: im.data } }); });
    const request = JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: { temperature: 0, thinkingConfig: { thinkingLevel: 'low' }, responseMimeType: 'application/json', responseSchema: SCAN_SCHEMA },
    });
    let text = '';
    for (const model of MODELS) {
        try {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
                method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: request, signal: AbortSignal.timeout(TIMEOUT_MS),
            });
            if (!res.ok) { console.error('gemini', model, res.status, (await res.text()).slice(0, 300)); continue; }
            const out = await res.json();
            text = out?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || '').join('') || '';
            if (text) break;
        } catch (e) { console.error('gemini', model, String(e)); }
    }
    if (!text) return json({ error: 'Could not read the photos just now. Please try again in a minute.' }, 502);
    let parsed: unknown;
    try { parsed = JSON.parse(text); } catch { return json({ error: 'Could not read the photos. Try clearer photos.' }, 502); }
    return json({ people: cleanPeople(parsed), photos: images.length });
});
