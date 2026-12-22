import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Camera, ImagePlus, Check, Loader2, ScanLine, Search, Trash2, UserPlus, X } from 'lucide-react';
import { LISTS, type Row } from '../../src/lib/outreachTemplate';
import {
    createAgent, fixPhoneFor, importFor, kampalaToday, key9, loadAgentRows, loadAgents, phoneFixesFor, registerFor, savePersonFor, scanFormsFor, shrinkPhoto,
    type PhoneFix, type SaAgent, type ScannedPerson
} from '../../src/lib/superAgentApi';
import { PHONE_HELP, PHONE_PLACEHOLDER, tidyPhone, ugPhone } from '../../src/lib/ugPhone';
import WrongNumbers from './WrongNumbers';
import UgLocationPicker, { type UgPlace } from './UgLocationPicker';

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
    <div className={`rounded-[22px] bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-5 ${className}`}>{children}</div>
);
const ErrorBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/30 p-3.5 text-sm text-red-700 dark:text-red-300">{children}</div>
);

/**
 * Super agent (Marketing desk): register people for an agent who has no smartphone or email, from an on-site phone.
 * Pick the agent, then register one person or scan their paper forms. Everything is filed under that agent: it counts
 * as their registration and goes on their outreach list, exactly as if they had used their own Register and Report tabs.
 * Agent Supervision copy of the Marketing desk page (admin-portal superagent/SuperAgentDesk.tsx); keep the two in step.
 * The chosen agent is kept in the address (?sa=<agent id>).
 */
const MUTED = 'text-[#6B6680] dark:text-slate-400';
const INPUT = 'w-full h-[52px] rounded-[14px] border-2 border-transparent bg-[#F6F4FB] dark:bg-slate-800 px-4 text-[16px] focus:outline-none focus:border-brand transition-colors';
const LABEL = 'block text-[13px] font-bold mb-1.5';
const BTN = 'press min-h-[52px] px-5 rounded-[16px] inline-flex items-center justify-center gap-2 text-[15px] font-extrabold border-0 cursor-pointer disabled:opacity-50';
const PRIMARY = `${BTN} bg-brand text-white`;
const SECONDARY = `${BTN} bg-[#EFEAFB] dark:bg-slate-800 text-brand dark:text-violet-300`;

const YesNo: React.FC<{ value: string; onChange: (v: string) => void; label: string }> = ({ value, onChange, label }) => (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-2 gap-2">
        {['Yes', 'No'].map(o => (
            <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(value === o ? '' : o)}
                className={`press h-[52px] rounded-[14px] text-[15px] font-bold border-2 cursor-pointer ${value === o ? 'bg-brand text-white border-brand' : 'bg-[#F6F4FB] dark:bg-slate-800 border-transparent text-inherit'}`}>{o}</button>
        ))}
    </div>
);
const Pick: React.FC<{ id: string; value: string; onChange: (v: string) => void; list: string[] }> = ({ id, value, onChange, list }) => (
    <select id={id} value={value} onChange={e => onChange(e.target.value)} className={INPUT}>
        <option value="">Choose</option>
        {list.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
);
const Err: React.FC<{ text: string | null }> = ({ text }) => text ? <p role="alert" className="m-0 text-sm text-red-600 flex items-start gap-2"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{text}</p> : null;

// ---- Register one person for the agent ------------------------------------------------------------------------------
const RegisterOne: React.FC<{ agent: SaAgent; onSaved: (msg: string) => void }> = ({ agent, onSaved }) => {
    const blank = { name: '', phone: '', email: '', sex: '', age_band: '', smartphone: '', channel: 'Field', campaign: '', consent: false };
    const [f, setF] = useState(blank);
    const [place, setPlace] = useState<UgPlace>({ district: '', sub_county: '', village: '' });
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const set = <K extends keyof typeof blank>(k: K) => (v: (typeof blank)[K]) => setF(s => ({ ...s, [k]: v }));

    const submit = async (e: React.FormEvent) => {
        e.preventDefault(); setError(null);
        if (f.name.trim().length < 2) return setError('Enter the full name.');
        const phone = ugPhone(f.phone);
        if (!phone) return setError(PHONE_HELP);
        if (!f.consent) return setError('Tick that the person agreed that Welile may contact them.');
        setBusy(true);
        try {
            const location = [place.village, place.sub_county, place.district].filter(Boolean).join(', ');
            const r = await registerFor(agent.staff_id, { name: f.name.trim(), phone, email: f.email.trim(), location, campaign: f.campaign.trim(), consent: true });
            if (!r.ok) { setBusy(false); return setError(r.message || 'Could not register this person.'); }
            // and on the agent's outreach list (the template), unless they are already there
            await savePersonFor(agent.staff_id, {
                name: f.name.trim(), phone, sex: f.sex, age_band: f.age_band, smartphone: f.smartphone, consent: 'Yes', channel: f.channel,
                first_reached_on: kampalaToday(), reached_by: agent.name, district: place.district, sub_county: place.sub_county, village: place.village, _mode: 'new',
            }).catch(() => null);
            setF(blank); setPlace({ district: place.district, sub_county: place.sub_county, village: '' });
            onSaved(`${f.name.trim()} is registered for ${agent.name}${r.already ? ' (they were already registered)' : ''}.`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not register this person.');
        }
        setBusy(false);
    };

    return (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <div><label htmlFor="sa-name" className={LABEL}>Full name *</label><input id="sa-name" value={f.name} onChange={e => set('name')(e.target.value)} autoComplete="off" className={INPUT} /></div>
            <div className="grid sm:grid-cols-2 gap-4">
                <div><label htmlFor="sa-phone" className={LABEL}>Phone *</label><input id="sa-phone" type="tel" inputMode="tel" value={f.phone} onChange={e => set('phone')(e.target.value)} placeholder={PHONE_PLACEHOLDER} className={INPUT} /></div>
                <div><label htmlFor="sa-email" className={LABEL}>Email (if they have one)</label><input id="sa-email" type="email" value={f.email} onChange={e => set('email')(e.target.value)} className={INPUT} /></div>
            </div>
            <UgLocationPicker idPrefix="sa" value={place} onChange={setPlace} selectClass={INPUT} labelClass={LABEL} />
            <div className="grid sm:grid-cols-2 gap-4">
                <div><label htmlFor="sa-ch" className={LABEL}>How reached</label>
                    <select id="sa-ch" value={f.channel} onChange={e => set('channel')(e.target.value)} className={INPUT}>{LISTS.channel.map(o => <option key={o}>{o}</option>)}</select></div>
                <div><span className={LABEL}>Has a smartphone</span><YesNo value={f.smartphone} onChange={set('smartphone')} label="Has a smartphone" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div><label htmlFor="sa-sex" className={LABEL}>Sex</label><Pick id="sa-sex" value={f.sex} onChange={set('sex')} list={LISTS.sex} /></div>
                <div><label htmlFor="sa-age" className={LABEL}>Age band</label><Pick id="sa-age" value={f.age_band} onChange={set('age_band')} list={LISTS.age.filter(a => a !== 'Under 18')} /></div>
            </div>
            <div><label htmlFor="sa-camp" className={LABEL}>Campaign or event (optional)</label><input id="sa-camp" value={f.campaign} onChange={e => set('campaign')(e.target.value)} placeholder="e.g. Kasubi market outreach" className={INPUT} /></div>
            <label className="flex items-start gap-3 cursor-pointer rounded-[14px] bg-[#F6F4FB] dark:bg-slate-800 p-4">
                <input type="checkbox" checked={f.consent} onChange={e => set('consent')(e.target.checked)} className="w-5 h-5 mt-0.5 accent-[#5B2BC4]" />
                <span className="text-[15px]"><b>They agreed that Welile may contact them *</b><span className={`block text-xs ${MUTED}`}>Registered for the free AI Fundamentals course, as on the agent's Register tab.</span></span>
            </label>
            <Err text={error} />
            <button type="submit" disabled={busy} className={`${PRIMARY} w-full`}>{busy ? <><Loader2 size={18} className="animate-spin" /> Registering...</> : <><UserPlus size={18} /> Register for {agent.name.split(' ')[0]}</>}</button>
        </form>
    );
};

// ---- Scan the agent's paper forms ---------------------------------------------------------------------------------
interface Item extends ScannedPerson { keep: boolean; dup: boolean }
interface Photo { id: string; mime: string; data: string; preview: string }
const MAX_PHOTOS = 8;

const ScanFor: React.FC<{ agent: SaAgent; listed: Row[]; onSaved: (msg: string) => void }> = ({ agent, listed, onSaved }) => {
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [items, setItems] = useState<Item[] | null>(null);
    const [busy, setBusy] = useState<null | 'photos' | 'reading' | 'saving'>(null);
    const [error, setError] = useState<string | null>(null);
    const [consent, setConsent] = useState('');
    const [channel, setChannel] = useState('Field');
    const [date, setDate] = useState(kampalaToday());
    const [place, setPlace] = useState<UgPlace>({ district: '', sub_county: '', village: '' });
    const [register, setRegister] = useState(true);
    const onList = useMemo(() => new Set(listed.map(p => key9(String(p.phone || ''))).filter(k => k.length === 9)), [listed]);

    const addPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []); e.target.value = '';
        if (!files.length) return;
        setError(null);
        const room = MAX_PHOTOS - photos.length;
        if (room <= 0) return setError(`Up to ${MAX_PHOTOS} photos at a time. Read these first, then add more.`);
        setBusy('photos');
        try {
            const next: Photo[] = [];
            for (const f of files.slice(0, room)) { if (f.type.startsWith('image/')) next.push({ id: `${Date.now()}-${Math.random()}`, ...(await shrinkPhoto(f)) }); }
            setPhotos(p => [...p, ...next]);
        } catch { setError('One photo could not be opened. Try taking it again.'); }
        setBusy(null);
    };
    const read = async () => {
        setBusy('reading'); setError(null);
        try {
            const found = await scanFormsFor(agent.staff_id, photos.map(({ mime, data }) => ({ mime, data })));
            if (!found.length) setError('No names were found on these photos. Make sure the whole form is in the photo and it is not blurry.');
            else {
                const seen = new Set<string>();
                setItems(found.map(p => { const k = key9(p.phone); const dup = k.length === 9 && (onList.has(k) || seen.has(k)); if (k.length === 9) seen.add(k); return { ...p, phone: tidyPhone(p.phone), keep: !dup, dup }; }));
            }
        } catch (e) { setError(e instanceof Error ? e.message : 'Could not read the photos.'); }
        setBusy(null);
    };
    const edit = (i: number, patch: Partial<Item>) => setItems(l => l ? l.map((x, j) => j === i ? { ...x, ...patch } : x) : l);
    const kept = items?.filter(x => x.keep) || [];
    const bad = (x: Item) => x.name.trim().length < 2 || !ugPhone(x.phone);

    const save = async () => {
        setError(null);
        if (!kept.length) return setError('Tick at least one person to save.');
        const n = kept.filter(bad).length;
        if (n) return setError(`${n} ticked ${n === 1 ? 'row needs' : 'rows need'} a full name and a correct phone number (256 and 9 digits). Fix ${n === 1 ? 'it' : 'them'} or untick ${n === 1 ? 'it' : 'them'}.`);
        if (!consent) return setError('Choose whether these people agreed that Welile may contact them.');
        if (!date || date > kampalaToday()) return setError('Check the date on the forms. It cannot be empty or in the future.');
        setBusy('saving');
        try {
            const rows: Row[] = kept.map(x => ({
                name: x.name.trim(), phone: tidyPhone(x.phone), smartphone: x.smartphone, sex: x.sex, consent, channel, first_reached_on: date, reached_by: agent.name,
                occupation: LISTS.occupation.includes(x.occupation) ? x.occupation : '', district: place.district || x.district, sub_county: place.sub_county, village: place.village || x.village,
            }));
            const r = await importFor(agent.staff_id, rows);
            const failed = new Set(r.errors.map(e => e.row));
            const problems = r.errors.map(e => `${rows[e.row - 1]?.name || `Row ${e.row}`}: ${e.error}`);
            let registered = 0;
            if (register && consent === 'Yes') {
                const where = [place.village, place.sub_county, place.district].filter(Boolean).join(', ');
                for (let i = 0; i < rows.length; i++) {
                    if (failed.has(i + 1)) continue;
                    const res = await registerFor(agent.staff_id, { name: String(rows[i].name), phone: String(rows[i].phone), location: where || String(rows[i].district || ''), campaign: 'paper-form', consent: true, registeredOn: date })
                        .catch(err => ({ ok: false, message: err instanceof Error ? err.message : 'error', code: '' }));
                    if (res.ok) registered++;
                    else if (res.code !== 'duplicate' && res.code !== 'has_account') problems.push(`${rows[i].name}: not registered (${res.message})`);
                }
            }
            setItems(null); setPhotos([]); setConsent('');
            onSaved(`Saved ${r.people_added + r.people_updated} people for ${agent.name}${register && consent === 'Yes' ? `, ${registered} registered for AI Fundamentals` : ''}.${problems.length ? ` Not saved: ${problems.join('; ')}` : ''}`);
        } catch (e) { setError(e instanceof Error ? e.message : 'Could not save.'); }
        setBusy(null);
    };

    if (items) return (
        <div className="flex flex-col gap-4">
            <p className={`m-0 text-sm ${MUTED}`}>Check every row against the paper. Fix spelling or numbers and untick anyone not to save. <b>Check</b> means hard to read.</p>
            <ul className="m-0 p-0 list-none flex flex-col gap-2">
                {items.map((x, i) => (
                    <li key={i} className={`rounded-[16px] p-3 border-2 border-solid ${x.keep ? (bad(x) ? 'border-amber-400 bg-amber-50/60 dark:bg-amber-950/20' : 'border-transparent bg-[#F6F4FB] dark:bg-slate-800') : 'border-transparent bg-[#F6F4FB]/50 opacity-60'}`}>
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <input type="checkbox" checked={x.keep} onChange={e => edit(i, { keep: e.target.checked })} aria-label={`Save ${x.name || 'this row'}`} className="w-5 h-5 accent-[#5B2BC4]" />
                            <span className="text-[13px] font-bold">Person {i + 1}</span><span className={`text-[12px] ${MUTED}`}>· photo {x.photo}</span>
                            {x.unclear && <span className="text-[11px] font-bold rounded-full px-2 py-0.5 bg-amber-200 text-amber-900">Check</span>}
                            {x.dup && <span className="text-[11px] font-bold rounded-full px-2 py-0.5 bg-stone-200 text-stone-800">Already on {agent.name.split(' ')[0]}'s list</span>}
                        </div>
                        <div className="grid sm:grid-cols-[1.3fr_1fr_150px] gap-2">
                            <input value={x.name} onChange={e => edit(i, { name: e.target.value })} aria-label="Full name" placeholder="Full name" className={`${INPUT} !bg-white dark:!bg-night-2`} />
                            <input value={x.phone} onChange={e => edit(i, { phone: e.target.value })} aria-label="Phone" type="tel" inputMode="tel" placeholder="Phone" className={`${INPUT} !bg-white dark:!bg-night-2`} />
                            <YesNo value={x.smartphone} onChange={v => edit(i, { smartphone: v })} label="Has smartphone" />
                        </div>
                        {x.keep && !ugPhone(x.phone) && <p className="m-0 mt-2 text-[13px] font-semibold text-amber-800 dark:text-amber-200">Phone needs 256 and then 9 digits, for example 256772123456.</p>}
                    </li>
                ))}
            </ul>
            <div className="rounded-[16px] bg-[#F6F4FB] dark:bg-slate-800 p-4 flex flex-col gap-4">
                <p className="m-0 text-[15px] font-bold">For everyone on these forms</p>
                <div><span className={LABEL}>Did they agree that Welile may contact them? *</span><YesNo value={consent} onChange={setConsent} label="May Welile contact them" /></div>
                <div className="grid sm:grid-cols-2 gap-4">
                    <div><label htmlFor="sas-ch" className={LABEL}>How reached</label><select id="sas-ch" value={channel} onChange={e => setChannel(e.target.value)} className={`${INPUT} !bg-white dark:!bg-night-2`}>{LISTS.channel.map(o => <option key={o}>{o}</option>)}</select></div>
                    <div><label htmlFor="sas-date" className={LABEL}>Date on the forms</label><input id="sas-date" type="date" value={date} max={kampalaToday()} onChange={e => setDate(e.target.value)} className={`${INPUT} !bg-white dark:!bg-night-2`} /></div>
                </div>
                <UgLocationPicker idPrefix="sas" value={place} onChange={setPlace} selectClass={`${INPUT} !bg-white dark:!bg-night-2`} labelClass={LABEL} />
                {consent === 'Yes' && (
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" checked={register} onChange={e => setRegister(e.target.checked)} className="w-5 h-5 mt-0.5 accent-[#5B2BC4]" />
                        <span className="text-[14px]"><b>Also register them for AI Fundamentals</b><span className={`block text-xs ${MUTED}`}>They count as {agent.name}'s registrations.</span></span>
                    </label>
                )}
            </div>
            <Err text={error} />
            <div className="flex gap-2">
                <button type="button" onClick={() => setItems(null)} disabled={!!busy} className={SECONDARY}>Back</button>
                <button type="button" onClick={() => void save()} disabled={!!busy} className={`${PRIMARY} flex-1`}>{busy === 'saving' ? <><Loader2 size={18} className="animate-spin" /> Saving...</> : <><Check size={18} /> Save {kept.length} for {agent.name.split(' ')[0]}</>}</button>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col gap-4">
            <p className={`m-0 text-sm ${MUTED}`}>Photograph {agent.name}'s paper forms (whole page, flat, good light). Welile reads names, phones and smartphone ticks; you check them before saving.</p>
            {/* Take photo opens the phone camera straight away; Choose from gallery is for photos already taken */}
            <div className={`grid grid-cols-1 gap-2 ${photos.length >= MAX_PHOTOS ? 'opacity-50 pointer-events-none' : ''}`}>
                <label className={`${photos.length ? SECONDARY : PRIMARY} w-full cursor-pointer`}>
                    <Camera size={18} /> {photos.length ? 'Take the next photo' : 'Take photo'}
                    <input type="file" accept="image/*" capture="environment" onChange={e => void addPhotos(e)} className="sr-only" />
                </label>
                <label className={`${SECONDARY} w-full cursor-pointer`}>
                    <ImagePlus size={18} /> Choose from gallery
                    <input type="file" accept="image/*" multiple onChange={e => void addPhotos(e)} className="sr-only" />
                </label>
            </div>
            {photos.length > 0 && (
                <ul className="m-0 p-0 list-none grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {photos.map((p, i) => (
                        <li key={p.id} className="relative rounded-[12px] overflow-hidden bg-[#F6F4FB] aspect-[3/4]">
                            <img src={p.preview} alt={`Form photo ${i + 1}`} className="w-full h-full object-cover" />
                            <button type="button" onClick={() => setPhotos(l => l.filter(x => x.id !== p.id))} aria-label={`Remove photo ${i + 1}`} className="absolute right-1.5 top-1.5 w-8 h-8 rounded-full bg-black/60 text-white inline-flex items-center justify-center border-0 cursor-pointer"><Trash2 size={15} /></button>
                        </li>
                    ))}
                </ul>
            )}
            <Err text={error} />
            {photos.length > 0 && (
                <button type="button" onClick={() => void read()} disabled={!!busy} className={`${PRIMARY} w-full`}>
                    {busy === 'reading' ? <><Loader2 size={18} className="animate-spin" /> Reading... (up to a minute)</> : <><ScanLine size={18} /> Read {photos.length} {photos.length === 1 ? 'form' : 'forms'}</>}
                </button>
            )}
            {photos.length > 0 && !busy && <button type="button" onClick={() => setPhotos([])} className={`${SECONDARY} w-full`}><X size={16} /> Clear photos</button>}
        </div>
    );
};

// ---- The page -------------------------------------------------------------------------------------------------------
// ---- Add an agent with no email or smartphone ------------------------------------------------------------------------
const AddAgent: React.FC<{ onAdded: (staffId: string) => void; onCancel: () => void }> = ({ onAdded, onCancel }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [existing, setExisting] = useState<string | null>(null);
    const submit = async (e: React.FormEvent) => {
        e.preventDefault(); setError(null); setExisting(null);
        if (name.trim().length < 3) return setError("Enter the agent's full name.");
        const clean = ugPhone(phone);
        if (!clean) return setError(PHONE_HELP);
        setBusy(true);
        try {
            const r = await createAgent(name.trim(), clean);
            if (r.ok && r.staff_id) return onAdded(r.staff_id);
            setError(r.message || 'Could not add this agent.');
            if (r.code === 'exists' && r.active && r.staff_id) setExisting(r.staff_id);
        } catch (err) { setError(err instanceof Error ? err.message : 'Could not add this agent.'); }
        setBusy(false);
    };
    return (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <div>
                <p className="m-0 text-[17px] font-extrabold">Add an agent</p>
                <p className={`m-0 text-[13px] ${MUTED}`}>For an agent with no email or smartphone. They get an agent code but no login. You then register people for them here.</p>
            </div>
            <div><label htmlFor="na-name" className={LABEL}>Agent's full name *</label><input id="na-name" value={name} onChange={e => setName(e.target.value)} autoComplete="off" className={INPUT} /></div>
            <div><label htmlFor="na-phone" className={LABEL}>Agent's phone *</label><input id="na-phone" type="tel" inputMode="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder={PHONE_PLACEHOLDER} className={INPUT} /></div>
            <Err text={error} />
            {existing && <button type="button" onClick={() => onAdded(existing)} className={`${SECONDARY} w-full`}>Register for that agent instead</button>}
            <div className="flex gap-2">
                <button type="button" onClick={onCancel} disabled={busy} className={SECONDARY}>Cancel</button>
                <button type="submit" disabled={busy} className={`${PRIMARY} flex-1`}>{busy ? <><Loader2 size={18} className="animate-spin" /> Adding...</> : <><UserPlus size={18} /> Add agent</>}</button>
            </div>
        </form>
    );
};

const SuperAgentDesk: React.FC = () => {
    const [params, setParams] = useSearchParams();
    const agentId = params.get('sa') || '';
    const mode = params.get('sm') === 'scan' ? 'scan' : 'one';
    const [agents, setAgents] = useState<SaAgent[] | null>(null);
    const [rows, setRows] = useState<Row[]>([]);
    const [fixes, setFixes] = useState<PhoneFix[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);
    const [q, setQ] = useState('');
    const [adding, setAdding] = useState(false);

    const go = (patch: Record<string, string | null>) => {
        const next = new URLSearchParams(params);
        Object.entries(patch).forEach(([k, v]) => { if (v) next.set(k, v); else next.delete(k); });
        setParams(next); window.scrollTo({ top: 0 });
    };
    const refresh = useCallback(async () => {
        try { setAgents(await loadAgents()); setError(null); } catch (e) { setError(e instanceof Error ? e.message : 'Could not load agents.'); }
    }, []);
    useEffect(() => { void refresh(); }, [refresh]);
    useEffect(() => { setRows([]); if (agentId) loadAgentRows(agentId).then(r => setRows(r.people || []), () => setRows([])); }, [agentId]);

    const loadFixes = useCallback(() => { if (agentId) phoneFixesFor(agentId).then(setFixes, () => setFixes([])); }, [agentId]);
    useEffect(() => { setFixes([]); loadFixes(); }, [loadFixes]);

    const agent = agents?.find(a => a.staff_id === agentId);
    const saved = (msg: string) => { setNotice(msg); void refresh(); if (agentId) loadAgentRows(agentId).then(r => setRows(r.people || []), () => undefined); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    const shown = useMemo(() => {
        const s = q.trim().toLowerCase();
        return (agents || []).filter(a => !s || `${a.name} ${a.code} ${a.phone || ''}`.toLowerCase().includes(s));
    }, [agents, q]);

    if (agentId && agent) {
        const recent = [...rows].sort((a, b) => String(b.first_reached_on || '').localeCompare(String(a.first_reached_on || ''))).slice(0, 8);
        return (
            <div className="flex flex-col gap-3">
                <button type="button" onClick={() => { setNotice(null); go({ sa: null, sm: null }); }} className="self-start press inline-flex items-center gap-2 bg-transparent border-0 p-0 cursor-pointer text-brand dark:text-violet-300 font-bold text-[15px]"><ArrowLeft size={18} /> All agents</button>
                <Card>
                    <p className={`m-0 text-[12px] font-bold uppercase tracking-[0.1em] ${MUTED}`}>Registering for</p>
                    <p className="m-0 text-[22px] font-extrabold">{agent.name} <span className={`text-[15px] font-semibold ${MUTED}`}>{agent.code}</span></p>
                    <p className={`m-0 text-[13px] ${MUTED}`}>{agent.registered_today} registered today · {agent.registered} in all · {agent.listed} on their outreach list</p>
                </Card>
                {notice && <div role="status" className="rounded-[16px] bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 p-4 text-[15px] flex items-start gap-2"><Check size={18} className="shrink-0 mt-0.5" /><span className="flex-1">{notice}</span><button onClick={() => setNotice(null)} aria-label="Close" className="bg-transparent border-0 cursor-pointer text-inherit p-0"><X size={16} /></button></div>}
                <WrongNumbers items={fixes} title={`Wrong phone numbers for ${agent.name.split(' ')[0]}`} onFix={(x, phone) => fixPhoneFor(agent.staff_id, x, phone)} onFixed={loadFixes} />
                <div className="grid grid-cols-2 gap-2" role="tablist">
                    <button type="button" role="tab" aria-selected={mode === 'one'} onClick={() => go({ sm: null })} className={`${BTN} ${mode === 'one' ? 'bg-brand text-white' : 'bg-white dark:bg-slate-900 text-inherit'}`}><UserPlus size={18} /> One person</button>
                    <button type="button" role="tab" aria-selected={mode === 'scan'} onClick={() => go({ sm: 'scan' })} className={`${BTN} ${mode === 'scan' ? 'bg-brand text-white' : 'bg-white dark:bg-slate-900 text-inherit'}`}><ScanLine size={18} /> Paper forms</button>
                </div>
                <Card>{mode === 'one' ? <RegisterOne key={agent.staff_id} agent={agent} onSaved={saved} /> : <ScanFor key={agent.staff_id} agent={agent} listed={rows} onSaved={saved} />}</Card>
                {recent.length > 0 && (
                    <Card>
                        <p className="m-0 text-[15px] font-extrabold">Latest on {agent.name.split(' ')[0]}'s list</p>
                        <ul className="m-0 mt-2 p-0 list-none divide-y divide-[#F0ECF8] dark:divide-slate-800">
                            {recent.map(p => <li key={String(p.id)} className="py-2"><span className="block text-[15px] font-bold">{p.name}</span><span className={`block text-[12px] ${MUTED}`}>{p.learner_id} · {p.phone || 'no phone'} · {p.first_reached_on}{p.district ? ` · ${p.district}` : ''}</span></li>)}
                        </ul>
                    </Card>
                )}
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            <div>
                <h2 className="m-0 text-[22px] font-extrabold tracking-[-0.01em]">Register for an agent</h2>
                <p className={`m-0 text-[13px] ${MUTED}`}>For agents without a smartphone or email. Choose the agent, then register people or scan their paper forms. Everyone you add counts for that agent.</p>
            </div>
            {error && <ErrorBox>{error}</ErrorBox>}
            {agentId && agents && !agent && <ErrorBox>That agent is not active any more. Choose another.</ErrorBox>}
            {adding ? (
                <Card><AddAgent onCancel={() => setAdding(false)} onAdded={id => { setAdding(false); void refresh().then(() => { setNotice('Agent added. You can now register people for them.'); go({ sa: id }); }); }} /></Card>
            ) : (
                <button type="button" onClick={() => setAdding(true)} className={`${SECONDARY} w-full`}><UserPlus size={18} /> Add an agent with no email or smartphone</button>
            )}
            <div className="relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                <input value={q} onChange={e => setQ(e.target.value)} placeholder="Find an agent by name, code or phone" aria-label="Find an agent" className={`${INPUT} !bg-white dark:!bg-night-2 pl-10`} />
            </div>
            {!agents && !error && <p className={`m-0 text-sm ${MUTED} flex items-center gap-2`}><Loader2 size={16} className="animate-spin" /> Loading agents...</p>}
            <ul className="m-0 p-0 list-none flex flex-col gap-2">
                {shown.map(a => (
                    <li key={a.staff_id}>
                        <button type="button" onClick={() => { setNotice(null); go({ sa: a.staff_id }); }} className="press w-full text-left rounded-[18px] bg-white dark:bg-slate-900 p-4 flex items-center gap-3 border-0 cursor-pointer text-inherit">
                            <span className="w-11 h-11 rounded-full bg-[#EFEAFB] text-brand font-extrabold inline-flex items-center justify-center shrink-0">{a.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}</span>
                            <span className="flex-1 min-w-0">
                                <span className="block text-[16px] font-bold truncate">{a.name}</span>
                                <span className={`block text-[12px] ${MUTED}`}>{a.code}{a.agent_type === 'field_only' ? ' · field agent' : ''}{a.phone ? ` · ${a.phone}` : ''}</span>
                            </span>
                            <span className="text-right shrink-0"><span className="block text-[18px] font-extrabold tabular-nums">{a.registered_today}</span><span className={`block text-[11px] ${MUTED}`}>today</span></span>
                        </button>
                    </li>
                ))}
                {agents && shown.length === 0 && <li className={`py-6 text-center text-sm ${MUTED}`}>No agent matches.</li>}
            </ul>
        </div>
    );
};

export default SuperAgentDesk;
