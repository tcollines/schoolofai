import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    AlertTriangle, BookOpen, Check, ChevronLeft, ChevronRight, ClipboardList, Download, FileSpreadsheet, Home, Loader2, Plus,
    RefreshCw, ScanLine, Search, Upload, UserPlus, WifiOff, X
} from 'lucide-react';
import { BTN_PRIMARY, BTN_SECONDARY, CARD, MUTED } from '../learn/learnUi';
import type { StaffProfile } from '../../src/lib/staffApi';
import UgLocationPicker from './UgLocationPicker';
import ScanForms from './ScanForms';
import { editPhone, fullPhone, phoneHelp, tidyPhone } from '../../src/lib/ugPhone';
import PhoneField from '../PhoneField';
import {
    LISTS, PEOPLE_COLS, buildOutreachWorkbook, parseOutreachWorkbook, templateFileName, type Row
} from '../../src/lib/outreachTemplate';
import {
    addLessons, dayText, flushOutreachQueue, importSheet, kampalaToday, loadMyCheck, loadMyRows, loadRegisteredNotListed, outreachQueued, outreachRefused, removeOutreachRefused,
    periodOf, periodText, savePerson, saveRequest, shiftPeriod,
    type ImportResult, type MyRows, type OutreachCheck, type Pending, type PeriodKind, type RegisteredNotListed
} from '../../src/lib/outreachApi';

/** The agent's outreach report: the Weekly Outreach Template (People, Lessons, Requests, Week check) as forms. */

const INPUT = 'w-full h-[50px] rounded-[14px] border-2 border-transparent bg-panel dark:bg-night-3 px-4 text-[16px] lg:text-[15px] focus:outline-none focus:border-brand transition-colors';
const AREA = 'w-full min-h-[84px] rounded-[14px] border-2 border-transparent bg-panel dark:bg-night-3 px-4 py-3 text-[16px] lg:text-[15px] focus:outline-none focus:border-brand transition-colors';
const LABEL = 'block text-[13px] font-bold mb-1.5';

type View = 'check' | 'people' | 'lessons' | 'requests';
type Sheet = null | { kind: 'person'; row?: Row; prefill?: Row; waiting?: string } | { kind: 'lesson'; personId?: string } | { kind: 'request'; row?: Row; waiting?: string } | { kind: 'upload' } | { kind: 'scan' };

const saveBlob = (blob: Blob, name: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
};

// ---- small form parts ------------------------------------------------------------------------------------------
const Field: React.FC<{ id: string; label: string; children: React.ReactNode; hint?: string }> = ({ id, label, children, hint }) => (
    <div>
        <label htmlFor={id} className={LABEL}>{label}</label>
        {children}
        {hint && <p className={`mt-1 text-xs ${MUTED}`}>{hint}</p>}
    </div>
);
const Pick: React.FC<{ id: string; value: string; onChange: (v: string) => void; list: string[]; blank?: string }> = ({ id, value, onChange, list, blank = 'Choose' }) => (
    <select id={id} value={value} onChange={e => onChange(e.target.value)} className={INPUT}>
        <option value="">{blank}</option>
        {list.map(o => <option key={o} value={o}>{o}</option>)}
        {value && !list.includes(value) && <option value={value}>{value}</option>}
    </select>
);
const YesNo: React.FC<{ id: string; value: string; onChange: (v: string) => void }> = ({ id, value, onChange }) => (
    <div id={id} role="radiogroup" className="grid grid-cols-2 gap-2">
        {['Yes', 'No'].map(o => (
            <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(value === o ? '' : o)}
                className={`press h-[50px] rounded-[14px] text-[15px] font-bold border-2 ${value === o ? 'bg-brand text-white border-brand' : 'bg-panel dark:bg-night-3 border-transparent'}`}>{o}</button>
        ))}
    </div>
);

const Drawer: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => {
    useEffect(() => {
        const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', k);
        document.body.style.overflow = 'hidden';
        return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
    }, [onClose]);
    return (
        <div className="fixed inset-0 !m-0 z-50 flex items-end sm:items-center justify-center bg-black/40" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
            <div className="bg-white dark:bg-night-2 w-full sm:max-w-[680px] max-h-[92vh] overflow-y-auto rounded-t-[26px] sm:rounded-[26px] p-5 sm:p-7" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between gap-3 mb-4">
                    <h2 className="m-0 text-[20px] font-extrabold tracking-[-0.02em]">{title}</h2>
                    <button onClick={onClose} aria-label="Close" className="press w-11 h-11 rounded-[14px] bg-panel dark:bg-night-3 inline-flex items-center justify-center"><X size={18} /></button>
                </div>
                {children}
            </div>
        </div>
    );
};

const ErrorLine: React.FC<{ text: string | null }> = ({ text }) => text
    ? <p role="alert" className="text-sm text-red-600 flex items-start gap-2"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{text}</p>
    : null;

// ---- People form -------------------------------------------------------------------------------------------------
const PersonForm: React.FC<{ row?: Row; prefill?: Row; agentName: string; onSaved: (msg: string) => void }> = ({ row, prefill, agentName, onSaved }) => {
    const init: Row = useMemo(() => {
        const base: Row = {};
        PEOPLE_COLS.forEach(c => { base[c.key] = (row?.[c.key] ?? prefill?.[c.key] ?? '') as any; });
        base.phone = editPhone(base.phone);
        if (!row) base.first_reached_on = base.first_reached_on || kampalaToday();
        base.reached_by = base.reached_by || agentName; // automatic: the agent filling the form
        return base;
    }, [row, prefill, agentName]);
    const [f, setF] = useState<Row>(init);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const set = (k: string) => (v: string) => setF(s => ({ ...s, [k]: v }));
    const ev = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(k)(e.target.value);
    const minorNoConsent = f.age_band === 'Under 18' && f.parent_consent !== 'Yes';
    const sys = (k: string) => row && row[k] === 'Yes' ? 'Welile shows Yes for this person' : undefined;

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (!String(f.name).trim()) return setError('Full name is needed.');
        // an old wrong number may stay as it is while other details are edited; anything typed must be right
        const samePhone = !!row?.id && !!row.phone && String(f.phone) === editPhone(row.phone);
        if (!minorNoConsent && !samePhone && !fullPhone(f.phone)) return setError(phoneHelp(f.phone));
        if (!f.consent) return setError('Ask "May Welile contact you later?" and choose Yes or No.');
        setBusy(true);
        const payload: Row = { ...f, phone: minorNoConsent ? '' : tidyPhone(f.phone) };
        if (row?.id) payload.id = row.id; else payload._mode = 'new';
        const r = await savePerson(payload);
        setBusy(false);
        if (!r.ok) return setError(r.error || 'Could not save.');
        onSaved(r.queued ? `${f.name} is saved on this phone and will be sent when you are online.` : row ? `${f.name} updated.` : `${f.name} added${r.learner_id ? ` as ${r.learner_id}` : ''}.`);
    };

    return (
        <form onSubmit={submit} className="space-y-4" noValidate>
            <div className={`grid gap-4 ${row?.learner_id ? 'sm:grid-cols-2' : ''}`}>
                <Field id="o-name" label="Full name *"><input id="o-name" value={f.name} onChange={ev('name')} autoComplete="off" className={INPUT} /></Field>
                {row?.learner_id && <div><span className={LABEL}>Learner ID</span><p className="m-0 h-[50px] flex items-center text-[16px] font-bold">{row.learner_id}</p></div>}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="o-age" label="Age band"><Pick id="o-age" value={f.age_band} onChange={set('age_band')} list={LISTS.age} /></Field>
                <Field id="o-sex" label="Sex"><Pick id="o-sex" value={f.sex} onChange={set('sex')} list={LISTS.sex} /></Field>
            </div>
            {f.age_band === 'Under 18' && (
                <Field id="o-pc" label="Parent consent (under 18)" hint="Without a parent's consent, the phone is not kept. We keep the name and school only.">
                    <YesNo id="o-pc" value={f.parent_consent} onChange={set('parent_consent')} />
                </Field>
            )}
            <Field id="o-phone" label={minorNoConsent ? 'Phone (not kept without parent consent)' : 'Phone *'} hint="One phone = one person. Do not reuse a phone for family members.">
                <PhoneField id="o-phone" value={minorNoConsent ? '' : f.phone} onChange={v => setF(s => ({ ...s, phone: v }))} disabled={minorNoConsent} className={`${INPUT} disabled:opacity-50`} />
            </Field>
            <Field id="o-consent" label="May Welile contact? *" hint="People with No are counted but never called."><YesNo id="o-consent" value={f.consent} onChange={set('consent')} /></Field>
            <UgLocationPicker idPrefix="o" value={{ district: f.district || '', sub_county: f.sub_county || '', village: f.village || '' }}
                onChange={v => setF(s => ({ ...s, ...v }))} selectClass={INPUT} labelClass={LABEL} />
            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="o-occ" label="Occupation"><Pick id="o-occ" value={f.occupation} onChange={set('occupation')} list={LISTS.occupation} /></Field>
                <Field id="o-sp" label="Has smartphone"><YesNo id="o-sp" value={f.smartphone} onChange={set('smartphone')} /></Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="o-ch" label="How reached"><Pick id="o-ch" value={f.channel} onChange={set('channel')} list={LISTS.channel} /></Field>
                <Field id="o-first" label="Date first reached" hint={row?.id ? 'This date stays the same when you edit.' : undefined}><input id="o-first" type="date" value={f.first_reached_on || ''} max={kampalaToday()} disabled={!!row?.id} onChange={ev('first_reached_on')} className={`${INPUT} disabled:opacity-60`} /></Field>
            </div>
            <Field id="o-learnt" label="What they learnt (own words)"><textarea id="o-learnt" value={f.learnt} onChange={ev('learnt')} className={AREA} /></Field>
            <Field id="o-fb" label="Feedback"><input id="o-fb" value={f.feedback} onChange={ev('feedback')} className={INPUT} /></Field>
            <details className="rounded-[16px] bg-panel/60 dark:bg-night-3/60 p-4">
                <summary className="cursor-pointer text-[15px] font-bold">Progress and outcome <span className={`font-semibold ${MUTED}`}>(optional)</span></summary>
                <p className={`text-xs mt-2 ${MUTED}`}>You can leave all of this empty. Account, enrolment, completion and certificate fill in by themselves when the person uses this phone number on Welile.</p>
                <div className="grid sm:grid-cols-3 gap-4 mt-3">
                    <Field id="o-acc" label="Account opened" hint={sys('account_opened')}><YesNo id="o-acc" value={f.account_opened} onChange={set('account_opened')} /></Field>
                    <Field id="o-enr" label="Enrolled in a course" hint={sys('enrolled')}><YesNo id="o-enr" value={f.enrolled} onChange={set('enrolled')} /></Field>
                    <Field id="o-comp" label="Completed course" hint={sys('completed')}><YesNo id="o-comp" value={f.completed} onChange={set('completed')} /></Field>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                    <Field id="o-cert" label="Certificate no."><input id="o-cert" value={f.certificate_no} onChange={ev('certificate_no')} className={INPUT} /></Field>
                    <Field id="o-certd" label="Certificate date"><input id="o-certd" type="date" value={f.certificate_date || ''} onChange={ev('certificate_date')} className={INPUT} /></Field>
                </div>
                <div className="grid sm:grid-cols-3 gap-4 mt-4">
                    <Field id="o-ai" label="Now using AI for work"><YesNo id="o-ai" value={f.using_ai} onChange={set('using_ai')} /></Field>
                    <Field id="o-job" label="Got a job / gig"><YesNo id="o-job" value={f.got_job} onChange={set('got_job')} /></Field>
                    <Field id="o-fu" label="Needs follow-up"><YesNo id="o-fu" value={f.follow_up} onChange={set('follow_up')} /></Field>
                </div>
                <div className="mt-4"><Field id="o-out" label="Outcome / notes"><textarea id="o-out" value={f.outcome} onChange={ev('outcome')} className={AREA} /></Field></div>
            </details>
            <ErrorLine text={error} />
            <button type="submit" disabled={busy} className={`${BTN_PRIMARY} w-full`}>{busy ? <><Loader2 className="animate-spin" size={18} /> Saving...</> : <><Check size={18} /> {row ? 'Save changes' : 'Add person'}</>}</button>
        </form>
    );
};

// ---- Lessons form (one lesson, one or many people) -----------------------------------------------------------------
const LessonForm: React.FC<{ people: Row[]; personId?: string; agentName: string; onSaved: (msg: string) => void }> = ({ people, personId, agentName, onSaved }) => {
    const [picked, setPicked] = useState<Record<string, string>>(() => (personId ? { [personId]: '' } : {}));
    const [q, setQ] = useState('');
    const [f, setF] = useState({ course: 'AI Fundamentals', lesson: '', date: kampalaToday(), mode: 'Field', teacher: agentName });
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const shown = useMemo(() => {
        const s = q.trim().toLowerCase();
        return people.filter(p => !s || `${p.name} ${p.learner_id} ${p.phone || ''}`.toLowerCase().includes(s)).slice(0, 200);
    }, [people, q]);
    const n = Object.keys(picked).length;
    const toggle = (id: string) => setPicked(s => { const c = { ...s }; if (id in c) delete c[id]; else c[id] = ''; return c; });

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (!n) return setError('Tick who attended.');
        if (!f.course) return setError('Choose the course.');
        if (!f.date) return setError('Date taught is needed.');
        const bad = Object.values(picked).find(v => v !== '' && (isNaN(Number(v)) || Number(v) < 0 || Number(v) > 100));
        if (bad !== undefined) return setError('Quiz scores must be 0 to 100.');
        setBusy(true);
        const r = await addLessons(Object.entries(picked).map(([id, score]) => ({ person_id: id, ...f, quiz_score: score })));
        setBusy(false);
        if (r.queued) return onSaved(`The lesson for ${n} ${n === 1 ? 'person' : 'people'} is saved on this phone and will be sent when you are online.`);
        if (!r.ok && !r.saved) return setError(r.error || r.errors?.[0]?.error || 'Could not save.');
        onSaved(`Lesson saved for ${r.saved ?? n} ${(r.saved ?? n) === 1 ? 'person' : 'people'}.${r.errors?.length ? ` ${r.errors.length} could not be saved.` : ''}`);
    };

    return (
        <form onSubmit={submit} className="space-y-4" noValidate>
            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="l-course" label="Course *"><Pick id="l-course" value={f.course} onChange={v => setF(s => ({ ...s, course: v }))} list={LISTS.course} /></Field>
                <Field id="l-date" label="Date taught *"><input id="l-date" type="date" value={f.date} max={kampalaToday()} onChange={e => setF(s => ({ ...s, date: e.target.value }))} className={INPUT} /></Field>
            </div>
            <Field id="l-lesson" label="Lesson / topic"><input id="l-lesson" value={f.lesson} onChange={e => setF(s => ({ ...s, lesson: e.target.value }))} placeholder="Writing good prompts" className={INPUT} /></Field>
            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="l-mode" label="Where"><Pick id="l-mode" value={f.mode} onChange={v => setF(s => ({ ...s, mode: v }))} list={LISTS.mode} /></Field>
                <Field id="l-teacher" label="Teacher"><input id="l-teacher" value={f.teacher} onChange={e => setF(s => ({ ...s, teacher: e.target.value }))} className={INPUT} /></Field>
            </div>
            <div>
                <p className={LABEL}>Who attended * <span className={`font-normal ${MUTED}`}>({n} ticked)</span></p>
                {people.length === 0
                    ? <p className={`text-sm ${MUTED}`}>Add people to your list first. A lesson must belong to someone on your People list.</p>
                    : (
                        <>
                            <div className="relative mb-2">
                                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                                <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, ID or phone" aria-label="Search people" className={`${INPUT} pl-10`} />
                            </div>
                            <ul className="m-0 p-0 list-none max-h-[300px] overflow-y-auto rounded-[16px] bg-panel dark:bg-night-3 divide-y divide-white dark:divide-night-2">
                                {shown.map(p => {
                                    const on = p.id in picked;
                                    return (
                                        <li key={p.id} className="flex items-center gap-3 px-3 py-2">
                                            <label className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer min-h-[40px]">
                                                <input type="checkbox" checked={on} onChange={() => toggle(p.id)} className="accent-[#5B2BC4] w-5 h-5 shrink-0" />
                                                <span className="min-w-0"><span className="block text-[15px] font-semibold truncate">{p.name}</span><span className={`block text-xs ${MUTED}`}>{p.learner_id}</span></span>
                                            </label>
                                            {on && <input aria-label={`Quiz score for ${p.name}`} inputMode="decimal" value={picked[p.id]} onChange={e => setPicked(s => ({ ...s, [p.id]: e.target.value }))} placeholder="Quiz %" className="w-[86px] h-10 rounded-[12px] bg-white dark:bg-night-2 px-3 text-[15px] border-2 border-transparent focus:border-brand focus:outline-none" />}
                                        </li>
                                    );
                                })}
                            </ul>
                        </>
                    )}
            </div>
            <ErrorLine text={error} />
            <button type="submit" disabled={busy || !people.length} className={`${BTN_PRIMARY} w-full`}>{busy ? <><Loader2 className="animate-spin" size={18} /> Saving...</> : <><Check size={18} /> Save lesson</>}</button>
        </form>
    );
};

// ---- Requests form -------------------------------------------------------------------------------------------------
const RequestForm: React.FC<{ row?: Row; people: Row[]; onSaved: (msg: string) => void }> = ({ row, people, onSaved }) => {
    const [f, setF] = useState<Row>(() => ({
        type: row?.type || 'rent', name: row?.name || '', phone: editPhone(row?.phone), learner_id: row?.learner_id || '', district: row?.district || '',
        area: row?.area || '', rent_amount: row?.rent_amount ?? '', landlord_name: row?.landlord_name || '', landlord_phone: editPhone(row?.landlord_phone),
        date: row?.date || kampalaToday(), note: row?.note || '',
    }));
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const ev = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF(s => ({ ...s, [k]: e.target.value }));
    const fromPerson = (id: string) => { const p = people.find(x => x.id === id); if (p) setF(s => ({ ...s, name: p.name, phone: editPhone(p.phone) || s.phone, learner_id: p.learner_id, district: p.district || s.district, area: p.village || s.area })); };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (!f.name.trim()) return setError('Full name is needed.');
        const same = (k: 'phone' | 'landlord_phone') => !!row?.id && !!row[k] && String(f[k]) === editPhone(row[k]);
        if (!same('phone') && !fullPhone(f.phone)) return setError(phoneHelp(f.phone));
        if (String(f.landlord_phone || '').trim() && !same('landlord_phone') && !fullPhone(f.landlord_phone)) return setError(`Landlord phone: ${phoneHelp(f.landlord_phone)}`);
        setBusy(true);
        const r = await saveRequest({ ...f, phone: tidyPhone(f.phone), landlord_phone: tidyPhone(f.landlord_phone), ...(row?.id ? { id: row.id } : {}) });
        setBusy(false);
        if (!r.ok) return setError(r.error || 'Could not save.');
        onSaved(r.queued ? 'The request is saved on this phone and will be sent when you are online.' : `${f.type === 'rent' ? 'Rent' : f.type === 'job' ? 'Job' : 'Partnership'} request saved.${f.type === 'rent' ? ' It goes to the COO, then Tenant Ops.' : ''}`);
    };

    return (
        <form onSubmit={submit} className="space-y-4" noValidate>
            <Field id="q-type" label="Type *">
                <div id="q-type" role="radiogroup" className="grid grid-cols-3 gap-2">
                    {LISTS.rtype.map(t => (
                        <button key={t} type="button" role="radio" aria-checked={f.type === t} onClick={() => setF(s => ({ ...s, type: t }))}
                            className={`press h-[50px] rounded-[14px] text-[15px] font-bold border-2 capitalize ${f.type === t ? 'bg-brand text-white border-brand' : 'bg-panel dark:bg-night-3 border-transparent'}`}>{t}</button>
                    ))}
                </div>
            </Field>
            {!row && people.length > 0 && (
                <Field id="q-from" label="From your list (optional)">
                    <select id="q-from" defaultValue="" onChange={e => fromPerson(e.target.value)} className={INPUT}>
                        <option value="">Someone new</option>
                        {people.map(p => <option key={p.id} value={p.id}>{p.name} ({p.learner_id})</option>)}
                    </select>
                </Field>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="q-name" label="Full name *"><input id="q-name" value={f.name} onChange={ev('name')} className={INPUT} /></Field>
                <Field id="q-phone" label="Phone *"><PhoneField id="q-phone" value={f.phone} onChange={v => setF(s => ({ ...s, phone: v }))} className={INPUT} /></Field>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
                <Field id="q-lid" label="Learner ID (if a learner)"><input id="q-lid" value={f.learner_id} onChange={ev('learner_id')} className={INPUT} /></Field>
                <Field id="q-dist" label="District"><input id="q-dist" value={f.district} onChange={ev('district')} className={INPUT} /></Field>
                <Field id="q-area" label="Area / village"><input id="q-area" value={f.area} onChange={ev('area')} className={INPUT} /></Field>
            </div>
            {f.type === 'rent' && (
                <div className="grid sm:grid-cols-3 gap-4">
                    <Field id="q-rent" label="Monthly rent (UGX)"><input id="q-rent" inputMode="numeric" value={f.rent_amount} onChange={ev('rent_amount')} placeholder="250000" className={INPUT} /></Field>
                    <Field id="q-ll" label="Landlord name"><input id="q-ll" value={f.landlord_name} onChange={ev('landlord_name')} className={INPUT} /></Field>
                    <Field id="q-llp" label="Landlord phone"><PhoneField id="q-llp" value={f.landlord_phone} onChange={v => setF(s => ({ ...s, landlord_phone: v }))} className={INPUT} /></Field>
                </div>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
                <Field id="q-date" label="Date of request"><input id="q-date" type="date" value={f.date} max={kampalaToday()} onChange={ev('date')} className={INPUT} /></Field>
                <Field id="q-note" label="Notes"><input id="q-note" value={f.note} onChange={ev('note')} className={INPUT} /></Field>
            </div>
            <ErrorLine text={error} />
            <button type="submit" disabled={busy} className={`${BTN_PRIMARY} w-full`}>{busy ? <><Loader2 className="animate-spin" size={18} /> Saving...</> : <><Check size={18} /> Save request</>}</button>
        </form>
    );
};

// ---- Upload a filled sheet -----------------------------------------------------------------------------------------
const UploadSheet: React.FC<{ onDone: (msg: string) => void }> = ({ onDone }) => {
    const [parsed, setParsed] = useState<{ people: Row[]; lessons: Row[]; requests: Row[]; warnings: string[]; name: string } | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<ImportResult | null>(null);
    const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        setError(null); setResult(null); setParsed(null);
        if (file.size > 8 * 1024 * 1024) return setError('The file is too big (over 8 MB).');
        setBusy(true);
        try {
            const p = await parseOutreachWorkbook(await file.arrayBuffer());
            const skip = (r: Row) => !String(r.learner_id || r.request_id || '').toUpperCase().startsWith('EXAMPLE');
            setParsed({ people: p.people.filter(skip), lessons: p.lessons.filter(skip), requests: p.requests.filter(skip), warnings: p.warnings, name: file.name });
        } catch {
            setError('This file could not be read. Use the Welile outreach template (.xlsx).');
        }
        setBusy(false);
    };
    const send = async () => {
        if (!parsed) return;
        setBusy(true); setError(null);
        try {
            const r = await importSheet({ people: parsed.people, lessons: parsed.lessons, requests: parsed.requests });
            setResult(r);
        } catch (e: any) {
            setError(/fetch|network/i.test(e?.message || '') ? 'No connection. Try again when you are online.' : e?.message || 'Could not upload.');
        }
        setBusy(false);
    };

    if (result) {
        return (
            <div className="space-y-4">
                <p className="m-0 text-[15px]">Added {result.people_added} and updated {result.people_updated} people, saved {result.lessons_saved} lessons and {result.requests_saved} requests.</p>
                {result.errors.length > 0 && (
                    <div className="rounded-[16px] bg-[#FFF3D6] dark:bg-amber-950/30 text-[#6B4A00] dark:text-amber-200 p-4 text-sm">
                        <p className="m-0 font-bold">{result.errors.length} row{result.errors.length === 1 ? '' : 's'} could not be saved. Fix them in the file and upload it again:</p>
                        <ul className="mt-2 mb-0 pl-5 max-h-[220px] overflow-y-auto">{result.errors.map((e, i) => <li key={i}>{e.sheet} row {e.row}: {e.error}</li>)}</ul>
                    </div>
                )}
                <button onClick={() => onDone('Your sheet was uploaded.')} className={`${BTN_PRIMARY} w-full`}><Check size={18} /> Done</button>
            </div>
        );
    }
    return (
        <div className="space-y-4">
            <p className={`m-0 text-sm ${MUTED}`}>Filled the Excel template offline? Upload it here. People already on your list are updated (matched by Learner ID, then phone); nobody is deleted. The yellow example row is ignored.</p>
            <label className={`${BTN_SECONDARY} w-full cursor-pointer`}>
                <Upload size={18} /> Choose the Excel file
                <input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={pick} className="sr-only" />
            </label>
            {busy && !parsed && <p className={`text-sm ${MUTED} flex items-center gap-2`}><Loader2 className="animate-spin" size={16} /> Reading the file...</p>}
            {parsed && (
                <div className="rounded-[16px] bg-panel dark:bg-night-3 p-4 text-[15px] space-y-1">
                    <p className="m-0 font-bold">{parsed.name}</p>
                    <p className="m-0">{parsed.people.length} people, {parsed.lessons.length} lessons, {parsed.requests.length} requests</p>
                    {parsed.warnings.map((w, i) => <p key={i} className="m-0 text-sm text-amber-700 dark:text-amber-300">{w}</p>)}
                </div>
            )}
            <ErrorLine text={error} />
            {parsed && (parsed.people.length + parsed.lessons.length + parsed.requests.length > 0) && (
                <button onClick={() => void send()} disabled={busy} className={`${BTN_PRIMARY} w-full`}>{busy ? <><Loader2 className="animate-spin" size={18} /> Uploading...</> : <><Upload size={18} /> Upload to my report</>}</button>
            )}
        </div>
    );
};

// ---- The tab --------------------------------------------------------------------------------------------------------
const CHECK_ITEMS: { key: keyof OutreachCheck; label: (k: PeriodKind) => string; pct?: boolean }[] = [
    { key: 'people', label: () => 'People on the list (all weeks)' },
    { key: 'new', label: k => `New people this ${k}` },
    { key: 'growth', label: k => `Growth this ${k}`, pct: true },
    { key: 'no_phone', label: () => 'People with no phone' },
    { key: 'consent_yes', label: () => 'People who agreed to be contacted' },
    { key: 'lessons', label: k => `Lessons this ${k}` },
    { key: 'certificates', label: () => 'Certificates (all weeks)' },
    { key: 'rent', label: () => 'Rent requests (all)' },
    { key: 'job', label: () => 'Job requests (all)' },
    { key: 'partnership', label: () => 'Partnership requests (all)' },
];

const OutreachReport: React.FC<{ profile: StaffProfile }> = ({ profile }) => {
    const [view, setView] = useState<View>('check');
    const [rows, setRows] = useState<MyRows | null>(null);
    const [notListed, setNotListed] = useState<RegisteredNotListed[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [sheet, setSheet] = useState<Sheet>(null);
    const [notice, setNotice] = useState<string | null>(null);
    const [queued, setQueued] = useState(outreachQueued());
    const [refused, setRefused] = useState<Pending[]>(outreachRefused());
    const [kind, setKind] = useState<PeriodKind>('week');
    const [anchor, setAnchor] = useState(kampalaToday());
    const [check, setCheck] = useState<OutreachCheck | null>(null);
    const [q, setQ] = useState('');
    const [downloading, setDownloading] = useState(false);
    const period = periodOf(kind, anchor);
    const loadSeq = useRef(0);

    const load = useCallback(async () => {
        const seq = ++loadSeq.current;
        setError(null);
        try {
            const [r, n] = await Promise.all([loadMyRows(), loadRegisteredNotListed()]);
            if (seq !== loadSeq.current) return;
            setRows(r); setNotListed(n);
        } catch (e: any) {
            if (seq === loadSeq.current) setError(/could not find the function|PGRST202/i.test(e?.message || '') ? 'The outreach report is not switched on yet. Ask the COO.' : e?.message || 'Could not load your report.');
        }
    }, []);
    const loadCheck = useCallback(async () => {
        try { setCheck(await loadMyCheck(period.from, period.to)); } catch { setCheck(null); }
    }, [period.from, period.to]);

    const flush = useCallback(async () => {
        if (!outreachQueued()) return;
        const r = await flushOutreachQueue();
        setQueued(outreachQueued()); setRefused(outreachRefused());
        if (r.sent || r.rejected.length) {
            setNotice(`${r.sent} saved entr${r.sent === 1 ? 'y was' : 'ies were'} sent.${r.rejected.length ? ` Not accepted: ${r.rejected.map(x => `${x.what} (${x.reason})`).join('; ')}` : ''}`);
            void load(); void loadCheck();
        }
    }, [load, loadCheck]);

    useEffect(() => { void flush().then(load); }, []); // eslint-disable-line react-hooks/exhaustive-deps
    useEffect(() => { void loadCheck(); }, [loadCheck]);
    useEffect(() => {
        const on = () => void flush();
        window.addEventListener('online', on);
        return () => window.removeEventListener('online', on);
    }, [flush]);

    const saved = (msg: string) => {
        // a refused entry that was opened, corrected and saved leaves the waiting list
        if (sheet && 'waiting' in sheet && sheet.waiting) removeOutreachRefused(sheet.waiting);
        setRefused(outreachRefused());
        setSheet(null); setNotice(msg); setQueued(outreachQueued());
        void load(); void loadCheck();
    };

    const download = async () => {
        if (!rows) return;
        setDownloading(true);
        try {
            const blob = await buildOutreachWorkbook({ people: rows.people, lessons: rows.lessons, requests: rows.requests }, period);
            saveBlob(blob, templateFileName(period.from, period.to, profile.staff_code));
        } catch {
            setNotice('The file could not be made. Try again.');
        }
        setDownloading(false);
    };

    const people = rows?.people ?? [];
    const filtered = (list: Row[], fields: string[]) => {
        const s = q.trim().toLowerCase();
        const out = s ? list.filter(r => fields.some(f => String(r[f] ?? '').toLowerCase().includes(s))) : list;
        return [...out].reverse();
    };

    const TABS: { id: View; label: string; icon: React.ReactNode; count?: number }[] = [
        { id: 'check', label: 'My check', icon: <ClipboardList size={16} /> },
        { id: 'people', label: 'People', icon: <UserPlus size={16} />, count: rows?.people.length },
        { id: 'lessons', label: 'Lessons', icon: <BookOpen size={16} />, count: rows?.lessons.length },
        { id: 'requests', label: 'Requests', icon: <Home size={16} />, count: rows?.requests.length },
    ];

    return (
        <div className="space-y-4 max-w-[960px]">
            <section className={`${CARD} p-5 sm:p-6`}>
                <div className="flex items-start gap-3">
                    <span className="w-12 h-12 rounded-[15px] bg-brand text-white inline-flex items-center justify-center shrink-0"><FileSpreadsheet size={22} /></span>
                    <div className="flex-1 min-w-0">
                        <h2 className="m-0 text-[22px] font-extrabold tracking-[-0.02em]">Outreach report</h2>
                        <p className={`text-sm mt-1 ${MUTED}`}>The Weekly Outreach Template, filled as you go. One list that grows: add new people, update people already listed, never delete. The COO office sees it straight away.</p>
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                    <button onClick={() => setSheet({ kind: 'person' })} className={`${BTN_PRIMARY} !px-3 !text-[14px]`}><Plus size={17} /> Person</button>
                    <button onClick={() => setSheet({ kind: 'lesson' })} className={`${BTN_SECONDARY} !px-3 !text-[14px]`}><Plus size={17} /> Lesson</button>
                    <button onClick={() => setSheet({ kind: 'request' })} className={`${BTN_SECONDARY} !px-3 !text-[14px]`}><Plus size={17} /> Request</button>
                </div>
                <button onClick={() => setSheet({ kind: 'scan' })} className={`${BTN_SECONDARY} w-full mt-2 !text-[15px]`}><ScanLine size={18} /> Scan paper forms</button>
                <div className="flex flex-wrap gap-2 mt-2">
                    <button onClick={() => void download()} disabled={!rows || downloading} className={`${BTN_SECONDARY} !py-2.5 !text-[14px]`}>{downloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />} Download my sheet</button>
                    <button onClick={() => setSheet({ kind: 'upload' })} className={`${BTN_SECONDARY} !py-2.5 !text-[14px]`}><Upload size={16} /> Upload a filled sheet</button>
                </div>
            </section>

            {queued > 0 && (
                <div role="status" className="rounded-[18px] bg-[#FFF3D6] dark:bg-amber-950/30 text-[#6B4A00] dark:text-amber-200 p-4 text-[14px] flex items-center gap-3">
                    <WifiOff size={17} className="shrink-0" />
                    <span className="flex-1">{queued} report entr{queued === 1 ? 'y is' : 'ies are'} saved on this phone and will be sent when you are online.</span>
                    <button onClick={() => void flush()} className="press h-10 px-4 rounded-[12px] bg-ink text-white text-[13px] font-bold shrink-0">Send now</button>
                </div>
            )}
            {refused.length > 0 && (
                <section className="rounded-[18px] bg-[#FFF3D6] dark:bg-amber-950/30 text-[#6B4A00] dark:text-amber-200 p-4 text-[14px]">
                    <p className="m-0 font-bold">{refused.length} {refused.length === 1 ? 'entry was' : 'entries were'} not accepted. {refused.length === 1 ? 'It is' : 'They are'} kept on this phone until you correct {refused.length === 1 ? 'it' : 'them'}.</p>
                    <ul className="m-0 mt-3 p-0 list-none space-y-2">
                        {refused.map(x => (
                            <li key={x.at} className="rounded-[14px] bg-white/70 dark:bg-amber-900/30 p-3">
                                <p className="m-0 font-bold">{x.kind === 'lessons' ? 'Lesson' : String(x.payload?.name || 'Entry')}{x.payload?.phone ? ` · ${x.payload.phone}` : ''}</p>
                                <p className="m-0 mt-0.5 text-[13px]">{x.refused}</p>
                                <div className="flex gap-2 mt-2">
                                    {x.kind !== 'lessons' && <button onClick={() => setSheet(x.kind === 'person' ? { kind: 'person', waiting: x.at, ...(x.payload?.id ? { row: x.payload } : { prefill: x.payload }) } : { kind: 'request', waiting: x.at, row: x.payload })} className="press h-10 px-4 rounded-[12px] bg-ink text-white text-[13px] font-bold">Correct</button>}
                                    <button onClick={() => { if (window.confirm('Remove this entry from this phone? It was not saved to Welile.')) { removeOutreachRefused(x.at); setRefused(outreachRefused()); } }} className="press h-10 px-4 rounded-[12px] bg-white dark:bg-night-2 text-[13px] font-bold">Remove</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {notice && (
                <div role="status" className="rounded-[18px] bg-mint-soft text-[#0E5A35] dark:bg-emerald-950/30 dark:text-emerald-200 p-4 text-[14px] flex items-start gap-3">
                    <span className="flex-1">{notice}</span>
                    <button onClick={() => setNotice(null)} aria-label="Dismiss" className="press w-8 h-8 inline-flex items-center justify-center rounded-[10px]"><X size={16} /></button>
                </div>
            )}
            {error && <div role="alert" className={`${CARD} p-5 text-sm text-red-600 flex items-center gap-3`}><AlertTriangle size={17} /> <span className="flex-1">{error}</span><button onClick={() => void load()} className={BTN_SECONDARY}><RefreshCw size={16} /> Try again</button></div>}

            {notListed.length > 0 && (
                <section className={`${CARD} p-5`}>
                    <h3 className="m-0 text-[16px] font-extrabold">People you registered who are not on your list yet ({notListed.length})</h3>
                    <p className={`text-sm mt-1 mb-3 ${MUTED}`}>Tap one to add them. Name and phone are filled in for you.</p>
                    <div className="flex flex-wrap gap-2">
                        {notListed.slice(0, 12).map(p => (
                            <button key={p.phone} onClick={() => setSheet({ kind: 'person', prefill: { name: p.name, phone: p.phone, district: p.location || '', consent: p.consent ? 'Yes' : '', first_reached_on: p.registered_on, enrolled: p.course ? 'Yes' : '' } })}
                                className="press min-h-[44px] px-4 rounded-[14px] bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-200 text-[14px] font-bold inline-flex items-center gap-2"><Plus size={15} /> {p.name}</button>
                        ))}
                        {notListed.length > 12 && <span className={`text-sm self-center ${MUTED}`}>and {notListed.length - 12} more</span>}
                    </div>
                </section>
            )}

            <nav aria-label="Report sections" className="flex gap-2 overflow-x-auto pb-1">
                {TABS.map(t => (
                    <button key={t.id} onClick={() => { setView(t.id); setQ(''); }} aria-current={view === t.id ? 'page' : undefined}
                        className={`press shrink-0 min-h-[44px] px-4 rounded-full text-[14px] font-bold inline-flex items-center gap-2 ${view === t.id ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'bg-white dark:bg-night-2'}`}>
                        {t.icon}{t.label}{t.count !== undefined && <span className="opacity-70 tabular-nums">{t.count}</span>}
                    </button>
                ))}
            </nav>

            {view === 'check' && (
                <section className={`${CARD} p-5 sm:p-6`}>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                        <div className="inline-flex rounded-[14px] bg-panel dark:bg-night-3 p-1" role="radiogroup" aria-label="Period">
                            {(['day', 'week', 'month'] as PeriodKind[]).map(k => (
                                <button key={k} role="radio" aria-checked={kind === k} onClick={() => setKind(k)} className={`press h-10 px-4 rounded-[11px] text-[14px] font-bold capitalize ${kind === k ? 'bg-white dark:bg-night-2 shadow-sm' : ''}`}>{k === 'day' ? 'Today' : k}</button>
                            ))}
                        </div>
                        <div className="inline-flex items-center gap-1 ml-auto">
                            <button onClick={() => setAnchor(shiftPeriod(kind, period.from, -1))} aria-label="Previous" className="press w-10 h-10 rounded-[12px] bg-panel dark:bg-night-3 inline-flex items-center justify-center"><ChevronLeft size={18} /></button>
                            <span className="text-[14px] font-bold min-w-[150px] text-center">{periodText(kind, period.from, period.to)}</span>
                            <button onClick={() => setAnchor(shiftPeriod(kind, period.from, 1))} disabled={period.to >= kampalaToday()} aria-label="Next" className="press w-10 h-10 rounded-[12px] bg-panel dark:bg-night-3 inline-flex items-center justify-center disabled:opacity-40"><ChevronRight size={18} /></button>
                        </div>
                    </div>
                    <h3 className="m-0 text-[16px] font-extrabold">Quick check (works itself out)</h3>
                    {!check ? <p className={`text-sm ${MUTED} flex items-center gap-2`}><Loader2 size={16} className="animate-spin" /> Working it out...</p> : (
                        <dl className="m-0 mt-3 divide-y divide-panel dark:divide-night-3">
                            {CHECK_ITEMS.map(it => (
                                <div key={it.key} className="flex items-center justify-between gap-4 py-2.5">
                                    <dt className="text-[15px]">{it.label(kind)}</dt>
                                    <dd className="m-0 text-[17px] font-extrabold tabular-nums">{it.pct ? `${(Number(check[it.key]) * 100).toFixed(1)}%` : Number(check[it.key]).toLocaleString()}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                    <p className={`text-xs mt-3 ${MUTED}`}>Growth = new this {kind} ÷ people before this {kind}. Lists count everything up to the end of the {kind}.</p>
                </section>
            )}

            {view !== 'check' && (
                <section className={`${CARD} p-4 sm:p-5`}>
                    <div className="relative mb-3">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search" aria-label="Search" className={`${INPUT} pl-10`} />
                    </div>
                    {!rows && !error && <p className={`text-sm ${MUTED} flex items-center gap-2`}><Loader2 size={16} className="animate-spin" /> Loading...</p>}
                    {rows && view === 'people' && (
                        people.length === 0 ? <p className={`text-sm ${MUTED}`}>No one on your list yet. Tap "Person" to add the first.</p> : (
                            <ul className="m-0 p-0 list-none divide-y divide-panel dark:divide-night-3">
                                {filtered(people, ['name', 'learner_id', 'phone', 'district', 'village']).map(p => (
                                    <li key={p.id}>
                                        <button onClick={() => setSheet({ kind: 'person', row: p })} className="press w-full text-left flex items-center gap-3 py-3 bg-transparent border-0 cursor-pointer text-inherit">
                                            <span className="flex-1 min-w-0">
                                                <span className="block text-[15px] font-bold truncate">{p.name}</span>
                                                <span className={`block text-xs ${MUTED}`}>{p.learner_id} · {p.phone || 'no phone'} · reached {dayText(p.first_reached_on)}{p.district ? ` · ${p.district}` : ''}</span>
                                            </span>
                                            <span className="flex gap-1 shrink-0">
                                                {p.certificate_no && <span className="text-[11px] font-bold rounded-full px-2 py-1 bg-mint-soft text-[#0E5A35]">Certificate</span>}
                                                {p.follow_up === 'Yes' && <span className="text-[11px] font-bold rounded-full px-2 py-1 bg-[#FFF3D6] text-[#6B4A00]">Follow up</span>}
                                                {p.consent === 'No' && <span className="text-[11px] font-bold rounded-full px-2 py-1 bg-panel dark:bg-night-3">No calls</span>}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )
                    )}
                    {rows && view === 'lessons' && (
                        rows.lessons.length === 0 ? <p className={`text-sm ${MUTED}`}>No lessons yet. Tap "Lesson" to record one.</p> : (
                            <ul className="m-0 p-0 list-none divide-y divide-panel dark:divide-night-3">
                                {filtered(rows.lessons, ['name', 'learner_id', 'course', 'lesson']).map(l => (
                                    <li key={l.id} className="py-3">
                                        <span className="block text-[15px] font-bold">{l.name || l.learner_id} <span className={`font-normal ${MUTED}`}>· {l.course}</span></span>
                                        <span className={`block text-xs ${MUTED}`}>{dayText(l.date)}{l.lesson ? ` · ${l.lesson}` : ''}{l.mode ? ` · ${l.mode}` : ''}{l.quiz_score != null ? ` · quiz ${l.quiz_score}%` : ''}</span>
                                    </li>
                                ))}
                            </ul>
                        )
                    )}
                    {rows && view === 'requests' && (
                        rows.requests.length === 0 ? <p className={`text-sm ${MUTED}`}>No requests yet.</p> : (
                            <ul className="m-0 p-0 list-none divide-y divide-panel dark:divide-night-3">
                                {filtered(rows.requests, ['name', 'request_id', 'phone', 'type', 'area']).map(r => (
                                    <li key={r.id}>
                                        <button onClick={() => setSheet({ kind: 'request', row: r })} className="press w-full text-left py-3 bg-transparent border-0 cursor-pointer text-inherit">
                                            <span className="block text-[15px] font-bold"><span className="capitalize">{r.type}</span> · {r.name}</span>
                                            <span className={`block text-xs ${MUTED}`}>{r.request_id} · {dayText(r.date)}{r.rent_amount ? ` · UGX ${Number(r.rent_amount).toLocaleString()}` : ''}{r.area ? ` · ${r.area}` : ''}{r.coo_status === 'sent_to_tenant_ops' ? ' · sent to Tenant Ops' : ''}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )
                    )}
                </section>
            )}

            {sheet?.kind === 'person' && <Drawer title={sheet.row ? `Update ${sheet.row.name}` : 'Add a person'} onClose={() => setSheet(null)}><PersonForm row={sheet.row} prefill={sheet.prefill} agentName={rows?.agent || profile.display_name} onSaved={saved} /></Drawer>}
            {sheet?.kind === 'lesson' && <Drawer title="Record a lesson" onClose={() => setSheet(null)}><LessonForm people={people} personId={sheet.personId} agentName={rows?.agent || profile.display_name} onSaved={saved} /></Drawer>}
            {sheet?.kind === 'request' && <Drawer title={sheet.row ? 'Update request' : 'Rent, job or partnership request'} onClose={() => setSheet(null)}><RequestForm row={sheet.row} people={people} onSaved={saved} /></Drawer>}
            {sheet?.kind === 'upload' && <Drawer title="Upload a filled sheet" onClose={() => setSheet(null)}><UploadSheet onDone={saved} /></Drawer>}
            {sheet?.kind === 'scan' && <Drawer title="Scan paper forms" onClose={() => setSheet(null)}><ScanForms people={people} agentName={rows?.agent || profile.display_name} onDone={saved} /></Drawer>}
        </div>
    );
};

export default OutreachReport;
