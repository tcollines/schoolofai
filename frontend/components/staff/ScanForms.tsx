import React, { useMemo, useState } from 'react';
import { AlertTriangle, Camera, ImagePlus, Check, Loader2, ScanLine, Trash2, X } from 'lucide-react';
import { BTN_PRIMARY, BTN_SECONDARY, MUTED } from '../learn/learnUi';
import { LISTS, type Row } from '../../src/lib/outreachTemplate';
import { importSheet, kampalaToday, scanForms, shrinkPhoto, type ScannedPerson } from '../../src/lib/outreachApi';
import { registerStudent } from '../../src/lib/staffApi';
import { tidyPhone, ugPhone } from '../../src/lib/ugPhone';
import UgLocationPicker, { type UgPlace } from './UgLocationPicker';

/**
 * Scan paper forms: the agent photographs the paper registration forms, Welile reads the names, phones and smartphone
 * ticks, the agent checks every row, then saves them all to the People list (and, if chosen, registers them for the
 * free AI Fundamentals course, exactly like the Register tab). Nothing is saved before the agent presses Save.
 */
const INPUT = 'w-full h-[46px] rounded-[12px] border-2 border-transparent bg-panel dark:bg-night-3 px-3 text-[16px] lg:text-[15px] focus:outline-none focus:border-brand transition-colors';
const LABEL = 'block text-[13px] font-bold mb-1.5';
const MAX_PHOTOS = 8;
const key9 = (p: string) => p.replace(/\D/g, '').slice(-9);

interface Item extends ScannedPerson { keep: boolean; dup: boolean }
interface Photo { id: string; mime: string; data: string; preview: string }

const Toggle: React.FC<{ value: string; onChange: (v: string) => void; label: string }> = ({ value, onChange, label }) => (
    <div role="radiogroup" aria-label={label} className="grid grid-cols-2 gap-1.5">
        {['Yes', 'No'].map(o => (
            <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(value === o ? '' : o)}
                className={`press h-[46px] rounded-[12px] text-[14px] font-bold border-2 ${value === o ? 'bg-brand text-white border-brand' : 'bg-panel dark:bg-night-3 border-transparent'}`}>{o}</button>
        ))}
    </div>
);

const ScanForms: React.FC<{ people: Row[]; agentName: string; onDone: (msg: string) => void }> = ({ people, agentName, onDone }) => {
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [items, setItems] = useState<Item[] | null>(null);
    const [busy, setBusy] = useState<null | 'photos' | 'reading' | 'saving'>(null);
    const [error, setError] = useState<string | null>(null);
    const [consent, setConsent] = useState('');
    const [channel, setChannel] = useState('Field');
    const [date, setDate] = useState(kampalaToday());
    const [place, setPlace] = useState<UgPlace>({ district: '', sub_county: '', village: '' });
    const [register, setRegister] = useState(true);
    const [result, setResult] = useState<{ added: number; updated: number; registered: number; errors: string[] } | null>(null);

    const onList = useMemo(() => new Set(people.map(p => key9(String(p.phone || ''))).filter(k => k.length === 9)), [people]);

    const addPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        e.target.value = '';
        if (!files.length) return;
        setError(null);
        const room = MAX_PHOTOS - photos.length;
        if (room <= 0) return setError(`Up to ${MAX_PHOTOS} photos at a time. Read these first, then add more.`);
        setBusy('photos');
        try {
            const next: Photo[] = [];
            for (const f of files.slice(0, room)) {
                if (!f.type.startsWith('image/')) continue;
                const s = await shrinkPhoto(f);
                next.push({ id: `${Date.now()}-${Math.random()}`, ...s });
            }
            setPhotos(p => [...p, ...next]);
            if (files.length > room) setError(`Only the first ${room} photo${room === 1 ? '' : 's'} were added (up to ${MAX_PHOTOS} at a time).`);
        } catch {
            setError('One photo could not be opened. Try taking it again.');
        }
        setBusy(null);
    };

    const read = async () => {
        if (!photos.length) return;
        setBusy('reading'); setError(null);
        try {
            const found = await scanForms(photos.map(({ mime, data }) => ({ mime, data })));
            if (!found.length) { setError('No names were found on these photos. Make sure the whole form is in the photo and it is not blurry.'); setBusy(null); return; }
            const seen = new Set<string>();
            setItems(found.map(p => {
                const k = key9(p.phone);
                const dup = (k.length === 9 && onList.has(k)) || (k.length === 9 && seen.has(k));
                if (k.length === 9) seen.add(k);
                return { ...p, phone: tidyPhone(p.phone), keep: !dup, dup };
            }));
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Could not read the photos.');
        }
        setBusy(null);
    };

    const edit = (i: number, patch: Partial<Item>) => setItems(l => l ? l.map((x, j) => j === i ? { ...x, ...patch } : x) : l);
    const kept = items?.filter(x => x.keep) || [];
    const problems = kept.filter(x => x.name.trim().length < 2 || !ugPhone(x.phone));

    const save = async () => {
        if (!items) return;
        setError(null);
        if (!kept.length) return setError('Tick at least one person to save.');
        if (problems.length) return setError(`${problems.length} ticked ${problems.length === 1 ? 'row needs' : 'rows need'} a full name and a correct phone number (256 and 9 digits). Fix ${problems.length === 1 ? 'it' : 'them'} or untick ${problems.length === 1 ? 'it' : 'them'}.`);
        if (!consent) return setError('Choose whether these people agreed that Welile may contact them.');
        if (!date || date > kampalaToday()) return setError('Check the date on the forms. It cannot be empty or in the future.');
        setBusy('saving');
        try {
            const rows: Row[] = kept.map(x => ({
                name: x.name.trim(), phone: tidyPhone(x.phone), smartphone: x.smartphone, sex: x.sex, occupation: LISTS.occupation.includes(x.occupation) ? x.occupation : '',
                consent, channel, first_reached_on: date, reached_by: agentName,
                district: place.district || x.district, sub_county: place.sub_county, village: place.village || x.village,
            }));
            const r = await importSheet({ people: rows, lessons: [], requests: [] });
            const failed = new Set(r.errors.map(e => e.row));
            const errors = r.errors.map(e => `${rows[e.row - 1]?.name || `Row ${e.row}`}: ${e.error}`);
            let registered = 0;
            if (register && consent === 'Yes') {
                const where = [place.village, place.sub_county, place.district].filter(Boolean).join(', ');
                for (let i = 0; i < rows.length; i++) {
                    if (failed.has(i + 1)) continue;
                    const x = rows[i];
                    const res = await registerStudent({
                        name: String(x.name), email: '', phone: String(x.phone), courseTitle: 'AI Fundamentals (free)', courseSlug: 'ai-fundamentals',
                        campaign: 'paper-form', notes: 'From a scanned paper form', location: where || String(x.district || x.village || ''), consent: true, registeredOn: date,
                    }).catch(() => ({ ok: false, message: 'Could not register' } as { ok: boolean; message?: string; code?: string }));
                    if (res.ok) registered++;
                    // someone already registered or with an account is fine: they are on the list either way
                    else if (!/already|has_account/i.test(`${(res as { code?: string }).code || ''} ${res.message || ''}`)) errors.push(`${x.name}: not registered (${res.message || 'error'})`);
                }
            }
            setResult({ added: r.people_added, updated: r.people_updated, registered, errors });
        } catch (e) {
            setError(/fetch|network/i.test(e instanceof Error ? e.message : '') ? 'No connection. Your rows are still here: try again when you are online.' : (e instanceof Error ? e.message : 'Could not save.'));
        }
        setBusy(null);
    };

    if (result) {
        return (
            <div className="space-y-4">
                <p className="m-0 text-[16px] font-bold">Added {result.added} {result.added === 1 ? 'person' : 'people'} to your list{result.updated ? ` and updated ${result.updated}` : ''}.</p>
                {register && consent === 'Yes' && <p className="m-0 text-[15px]">{result.registered} registered for AI Fundamentals, as on the Register tab.</p>}
                {result.errors.length > 0 && (
                    <div className="rounded-[16px] bg-[#FFF3D6] dark:bg-amber-950/30 text-[#6B4A00] dark:text-amber-200 p-4 text-sm">
                        <p className="m-0 font-bold">Not saved:</p>
                        <ul className="mt-2 mb-0 pl-5">{result.errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
                    </div>
                )}
                <button onClick={() => onDone(`Saved ${result.added + result.updated} people from your paper forms.`)} className={`${BTN_PRIMARY} w-full`}><Check size={18} /> Done</button>
            </div>
        );
    }

    if (items) {
        return (
            <div className="space-y-4">
                <p className={`m-0 text-sm ${MUTED}`}>Check every row against the paper. Fix any spelling or number, and untick anyone you do not want to save. Rows marked <b>Check</b> were hard to read.</p>
                <ul className="m-0 p-0 list-none space-y-2">
                    {items.map((x, i) => {
                        const bad = x.keep && (x.name.trim().length < 2 || !ugPhone(x.phone));
                        return (
                            <li key={i} className={`rounded-[16px] p-3 border-2 ${x.keep ? (bad ? 'border-amber-400 bg-amber-50/60 dark:bg-amber-950/20' : 'border-transparent bg-panel/70 dark:bg-night-3/70') : 'border-transparent bg-panel/30 dark:bg-night-3/30 opacity-60'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <input type="checkbox" checked={x.keep} onChange={e => edit(i, { keep: e.target.checked })} aria-label={`Save ${x.name || 'this row'}`} className="w-5 h-5 accent-[#5B2BC4]" />
                                    <span className="text-[13px] font-bold">Person {i + 1}</span>
                                    <span className={`text-[12px] ${MUTED}`}>· photo {x.photo}</span>
                                    {x.unclear && <span className="text-[11px] font-bold rounded-full px-2 py-0.5 bg-amber-200 text-amber-900">Check</span>}
                                    {x.dup && <span className="text-[11px] font-bold rounded-full px-2 py-0.5 bg-stone-200 text-stone-800 dark:bg-night-2 dark:text-stone-200">Already on your list</span>}
                                </div>
                                <div className="grid sm:grid-cols-[1.3fr_1fr_150px] gap-2">
                                    <input value={x.name} onChange={e => edit(i, { name: e.target.value })} aria-label="Full name" placeholder="Full name" className={INPUT} />
                                    <input value={x.phone} onChange={e => edit(i, { phone: e.target.value })} aria-label="Phone" type="tel" inputMode="tel" placeholder="Phone" className={INPUT} />
                                    <Toggle value={x.smartphone} onChange={v => edit(i, { smartphone: v })} label="Has smartphone" />
                                </div>
                                {x.keep && !ugPhone(x.phone) && <p className="m-0 mt-2 text-[13px] font-semibold text-amber-800 dark:text-amber-200">Phone needs 256 and then 9 digits, for example 256772123456.</p>}
                            </li>
                        );
                    })}
                </ul>
                <p className={`m-0 text-[12px] ${MUTED}`}>Last column: has a smartphone (Yes / No).</p>

                <div className="rounded-[16px] bg-panel dark:bg-night-3 p-4 space-y-4">
                    <p className="m-0 text-[15px] font-bold">For everyone on these forms</p>
                    <div>
                        <span className={LABEL}>Did they agree that Welile may contact them? *</span>
                        <Toggle value={consent} onChange={setConsent} label="May Welile contact them" />
                        <p className={`mt-1 mb-0 text-xs ${MUTED}`}>People with No are counted but never called, and are not registered for a course.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div><label htmlFor="sc-ch" className={LABEL}>How reached</label>
                            <select id="sc-ch" value={channel} onChange={e => setChannel(e.target.value)} className={INPUT}>{LISTS.channel.map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label htmlFor="sc-date" className={LABEL}>Date on the forms</label>
                            <input id="sc-date" type="date" value={date} max={kampalaToday()} onChange={e => setDate(e.target.value)} className={INPUT} /></div>
                    </div>
                    <UgLocationPicker idPrefix="sc" value={place} onChange={setPlace} selectClass={INPUT} labelClass={LABEL} />
                    {consent === 'Yes' && (
                        <label className="flex items-start gap-3 cursor-pointer">
                            <input type="checkbox" checked={register} onChange={e => setRegister(e.target.checked)} className="w-5 h-5 mt-0.5 accent-[#5B2BC4]" />
                            <span className="text-[14px]"><b>Also register them for AI Fundamentals</b><span className={`block text-xs ${MUTED}`}>Same as the Register tab: they count as your registrations and get the joining message.</span></span>
                        </label>
                    )}
                </div>

                {error && <p role="alert" className="text-sm text-red-600 flex items-start gap-2"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{error}</p>}
                <div className="flex gap-2">
                    <button type="button" onClick={() => { setItems(null); setError(null); }} disabled={!!busy} className={BTN_SECONDARY}>Back</button>
                    <button type="button" onClick={() => void save()} disabled={!!busy} className={`${BTN_PRIMARY} flex-1`}>
                        {busy === 'saving' ? <><Loader2 className="animate-spin" size={18} /> Saving...</> : <><Check size={18} /> Save {kept.length} {kept.length === 1 ? 'person' : 'people'}</>}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <p className={`m-0 text-sm ${MUTED}`}>Take a clear photo of each paper form (the whole page, flat, in good light). Welile reads the names, phone numbers and smartphone ticks. You check them before anything is saved.</p>
            {/* Take photo opens the phone camera straight away; Choose from gallery is for photos already taken */}
            <div className={`grid grid-cols-1 gap-2 ${photos.length >= MAX_PHOTOS ? 'opacity-50 pointer-events-none' : ''}`}>
                <label className={`${photos.length ? BTN_SECONDARY : BTN_PRIMARY} w-full cursor-pointer`}>
                    <Camera size={18} /> {photos.length ? 'Take the next photo' : 'Take photo'}
                    <input type="file" accept="image/*" capture="environment" onChange={e => void addPhotos(e)} className="sr-only" />
                </label>
                <label className={`${BTN_SECONDARY} w-full cursor-pointer`}>
                    <ImagePlus size={18} /> Choose from gallery
                    <input type="file" accept="image/*" multiple onChange={e => void addPhotos(e)} className="sr-only" />
                </label>
            </div>
            {photos.length > 0 && (
                <ul className="m-0 p-0 list-none grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {photos.map((p, i) => (
                        <li key={p.id} className="relative rounded-[12px] overflow-hidden bg-panel dark:bg-night-3 aspect-[3/4]">
                            <img src={p.preview} alt={`Form photo ${i + 1}`} className="w-full h-full object-cover" />
                            <span className="absolute left-1.5 top-1.5 text-[11px] font-bold bg-black/60 text-white rounded-full px-2 py-0.5">{i + 1}</span>
                            <button type="button" onClick={() => setPhotos(l => l.filter(x => x.id !== p.id))} aria-label={`Remove photo ${i + 1}`}
                                className="absolute right-1.5 top-1.5 w-8 h-8 rounded-full bg-black/60 text-white inline-flex items-center justify-center"><Trash2 size={15} /></button>
                        </li>
                    ))}
                </ul>
            )}
            {busy === 'photos' && <p className={`text-sm ${MUTED} flex items-center gap-2`}><Loader2 className="animate-spin" size={16} /> Preparing photos...</p>}
            {error && <p role="alert" className="text-sm text-red-600 flex items-start gap-2"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{error}</p>}
            {photos.length > 0 && (
                <button type="button" onClick={() => void read()} disabled={!!busy} className={`${BTN_PRIMARY} w-full`}>
                    {busy === 'reading' ? <><Loader2 className="animate-spin" size={18} /> Reading {photos.length} {photos.length === 1 ? 'form' : 'forms'}... (up to a minute)</> : <><ScanLine size={18} /> Read {photos.length} {photos.length === 1 ? 'form' : 'forms'}</>}
                </button>
            )}
            {photos.length > 0 && !busy && <button type="button" onClick={() => setPhotos([])} className={`${BTN_SECONDARY} w-full`}><X size={16} /> Clear photos</button>}
        </div>
    );
};

export default ScanForms;
