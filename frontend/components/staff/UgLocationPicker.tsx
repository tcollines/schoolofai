import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, MapPin, Search, X } from 'lucide-react';

/**
 * Place picker from Uganda's official lists (public/ug-locations, built by scripts/build-ug-locations.mjs).
 * One search box finds a district, sub-county or parish as you type ("kira" → Kira Division, Wakiso); then a second
 * search box finds the village in that area. Everything is optional, and anything missing from the lists can be typed.
 * The country list loads once (about 100 KB); a district's villages load only when that district is chosen.
 * Saves district, sub_county and village (the template's columns); the parish only narrows the village search.
 */
type Pair = [string, string];
interface Index { d: Pair[]; s: Record<string, Pair[]>; p: Record<string, Pair[]> }

let indexPromise: Promise<Index> | null = null;
const loadIndex = () => (indexPromise ||= fetch(`${import.meta.env.BASE_URL}ug-locations/index.json`).then(r => { if (!r.ok) throw new Error('no list'); return r.json(); }).catch(e => { indexPromise = null; throw e; }));
const villageCache: Record<string, Promise<Record<string, string[]>>> = {};
const loadVillages = (d: string) => (villageCache[d] ||= fetch(`${import.meta.env.BASE_URL}ug-locations/villages/${d}.json`).then(r => r.json()).catch(e => { delete villageCache[d]; throw e; }));

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const same = (a: string, b: string) => norm(a) === norm(b);
const MAX = 8;

export interface UgPlace { district: string; sub_county: string; village: string }

interface Area { kind: 0 | 1 | 2; name: string; district: string; dId: string; sub: string; sId: string; parish: string; pId: string; key: string }

// Every district (0), sub-county (1) and parish (2) as one searchable list, built once (about 12,600 entries)
let areasCache: Area[] | null = null;
const buildAreas = (ix: Index): Area[] => {
    if (areasCache) return areasCache;
    const out: Area[] = [];
    for (const [dId, dn] of ix.d) {
        out.push({ kind: 0, name: dn, district: dn, dId, sub: '', sId: '', parish: '', pId: '', key: norm(dn) });
        for (const [sId, sn] of ix.s[dId] || []) {
            out.push({ kind: 1, name: sn, district: dn, dId, sub: sn, sId, parish: '', pId: '', key: norm(sn) });
            for (const [pId, pn] of ix.p[sId] || []) out.push({ kind: 2, name: pn, district: dn, dId, sub: sn, sId, parish: pn, pId, key: norm(pn) });
        }
    }
    return (areasCache = out);
};

// Best matches first: the name starts with the search, then a word in it does, then it appears anywhere.
// Within each, a lighter weight (district before sub-county before parish) comes first.
const rank = <T,>(items: T[], q: string, keyOf: (t: T) => string, weight: (t: T) => number = () => 0): T[] => {
    const n = norm(q);
    if (!n) return [];
    const hits: [number, T][] = [];
    for (const it of items) {
        const k = keyOf(it);
        const tier = k.startsWith(n) ? 0 : k.includes(' ' + n) ? 1 : k.includes(n) ? 2 : -1;
        if (tier >= 0) hits.push([tier * 10 + weight(it), it]);
    }
    return hits.sort((a, b) => a[0] - b[0]).slice(0, MAX).map(h => h[1]);
};

const Row: React.FC<{ onPick: () => void; title: string; sub?: string }> = ({ onPick, title, sub }) => (
    <li>
        <button type="button" onMouseDown={e => e.preventDefault()} onClick={onPick}
            className="press w-full min-h-[52px] px-4 py-2 text-left flex items-center gap-3 bg-transparent border-0 cursor-pointer text-inherit hover:bg-brand/5">
            <MapPin size={16} className="shrink-0 opacity-50" />
            <span className="min-w-0"><span className="block text-[15px] font-bold truncate">{title}</span>{sub && <span className="block text-[12px] opacity-60 truncate">{sub}</span>}</span>
        </button>
    </li>
);

const SearchBox: React.FC<{ id: string; value: string; onChange: (v: string) => void; placeholder: string; className: string; disabled?: boolean; onFocus?: () => void; onBlur?: () => void }> = ({ id, value, onChange, placeholder, className, disabled, onFocus, onBlur }) => {
    const ref = useRef<HTMLInputElement>(null);
    return (
        <div className="relative">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-45 pointer-events-none" />
            <input ref={ref} id={id} type="text" inputMode="search" enterKeyHint="search" autoComplete="off" autoCorrect="off" spellCheck={false} disabled={disabled}
                value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)}
                onFocus={() => { onFocus?.(); setTimeout(() => ref.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300); }} onBlur={onBlur}
                className={`${className} !pl-11 !pr-11 disabled:opacity-60`} />
            {value && <button type="button" onClick={() => { onChange(''); ref.current?.focus(); }} aria-label="Clear"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full inline-flex items-center justify-center bg-transparent border-0 cursor-pointer text-inherit opacity-60"><X size={17} /></button>}
        </div>
    );
};

const List: React.FC<{ children: React.ReactNode; label: string }> = ({ children, label }) => (
    <ul aria-label={label} className="m-0 mt-2 p-0 list-none rounded-[14px] border border-solid border-black/10 dark:border-white/10 bg-white dark:bg-night-2 overflow-hidden divide-y divide-black/5 dark:divide-white/5 shadow-sm">{children}</ul>
);

const KIND = ['District', 'Sub-county', 'Parish'];

const UgLocationPicker: React.FC<{ value: UgPlace; onChange: (v: UgPlace) => void; selectClass: string; labelClass: string; idPrefix?: string }> = ({ value, onChange, selectClass, labelClass, idPrefix = 'loc' }) => {
    const [index, setIndex] = useState<Index | null>(null);
    const [failed, setFailed] = useState(false);
    const [typed, setTyped] = useState(false);           // "type it myself": plain boxes
    const [q, setQ] = useState('');
    const [parish, setParish] = useState<{ name: string; id: string } | null>(null);
    const [vq, setVq] = useState(value.village);
    const [vOpen, setVOpen] = useState(false);
    const [villages, setVillages] = useState<Record<string, string[]> | null>(null);
    useEffect(() => { loadIndex().then(setIndex, () => setFailed(true)); }, []);
    useEffect(() => { if (!vOpen) setVq(value.village); }, [value.village, vOpen]);

    const areas = useMemo(() => (index ? buildAreas(index) : []), [index]);
    const found = useMemo(() => rank(areas, q, a => a.key, a => a.kind), [areas, q]);

    const dId = useMemo(() => index?.d.find(([, n]) => same(n, value.district))?.[0] || '', [index, value.district]);
    const sId = useMemo(() => (dId && index?.s[dId]?.find(([, n]) => same(n, value.sub_county))?.[0]) || '', [index, dId, value.sub_county]);
    useEffect(() => { setVillages(null); if (dId) loadVillages(dId).then(setVillages, () => setVillages({})); }, [dId]);
    // Villages of the chosen parish, else of the sub-county, else of the whole district
    const villageList = useMemo(() => {
        if (!villages || !index || !dId) return [];
        const pIds = parish?.id ? [parish.id] : sId ? (index.p[sId] || []).map(([id]) => id) : (index.s[dId] || []).flatMap(([s]) => (index.p[s] || []).map(([id]) => id));
        return Array.from(new Set(pIds.flatMap(id => villages[id] || []))).sort((a, b) => a.localeCompare(b));
    }, [villages, index, dId, sId, parish]);
    const vFound = useMemo(() => rank(villageList, vq, norm), [villageList, vq]);

    const pick = (a: Area) => {
        setQ(''); setVq(''); setParish(a.pId ? { name: a.parish, id: a.pId } : null);
        onChange({ district: a.district, sub_county: a.sub, village: '' });
    };
    const clear = () => { setParish(null); setVq(''); onChange({ district: '', sub_county: '', village: '' }); };
    const setVillage = (v: string) => { setVq(v); onChange({ ...value, village: v }); };

    if (failed || typed) {
        // The lists could not load (offline on first use), or the person chose to type: plain boxes
        return (
            <div>
                <div className="grid sm:grid-cols-3 gap-3">
                    {(['district', 'sub_county', 'village'] as const).map(k => (
                        <div key={k}><label htmlFor={`${idPrefix}-${k}`} className={labelClass}>{k === 'sub_county' ? 'Sub-county' : k === 'village' ? 'Village / cell' : 'District'} (optional)</label>
                            <input id={`${idPrefix}-${k}`} value={value[k]} onChange={e => onChange({ ...value, [k]: e.target.value })} className={selectClass} autoComplete="off" /></div>
                    ))}
                </div>
                {!failed && <button type="button" onClick={() => setTyped(false)} className="mt-2 bg-transparent border-0 p-0 cursor-pointer text-brand font-bold text-[13px]">Search the list instead</button>}
            </div>
        );
    }

    const chosen = !!value.district;
    return (
        <div className="flex flex-col gap-3">
            <div>
                <label htmlFor={`${idPrefix}-place`} className={labelClass}>Place (optional)</label>
                {chosen ? (
                    <div className="flex items-center gap-3 rounded-[14px] bg-brand/10 px-4 min-h-[52px] py-2">
                        <Check size={18} className="shrink-0 text-brand" />
                        <span className="flex-1 min-w-0 text-[15px] font-bold leading-tight">
                            {[parish?.name, value.sub_county, value.district].filter(Boolean).join(', ')}
                            {index && !dId && <span className="block text-[12px] font-normal opacity-60">Typed, not from the list</span>}
                        </span>
                        <button type="button" onClick={clear} className="press shrink-0 h-9 px-3 rounded-full bg-white dark:bg-night-2 border-0 cursor-pointer text-[13px] font-bold text-brand">Change</button>
                    </div>
                ) : (
                    <>
                        <SearchBox id={`${idPrefix}-place`} value={q} onChange={setQ} className={selectClass} disabled={!index}
                            placeholder={index ? 'Type a district, sub-county or parish' : 'Loading places...'} />
                        {q.trim().length > 0 && index && (
                            found.length ? <List label="Matching places">{found.map(a => <Row key={`${a.kind}-${a.dId}-${a.sId}-${a.pId}`} onPick={() => pick(a)} title={a.name}
                                sub={a.kind === 0 ? 'District' : a.kind === 1 ? `${KIND[1]} · ${a.district}` : `${KIND[2]} · ${a.sub}, ${a.district}`} />)}</List>
                                : <p className="m-0 mt-2 text-[13px] opacity-80">No place called "{q.trim()}". Check the spelling, or <button type="button" onClick={() => { onChange({ district: q.trim(), sub_county: '', village: '' }); setQ(''); }} className="bg-transparent border-0 p-0 cursor-pointer text-brand font-bold text-[13px]">use it as typed</button>.</p>
                        )}
                    </>
                )}
            </div>
            {chosen && (
                <div>
                    <label htmlFor={`${idPrefix}-village`} className={labelClass}>Village / cell (optional)</label>
                    <SearchBox id={`${idPrefix}-village`} value={vq} onChange={setVillage} className={selectClass}
                        onFocus={() => setVOpen(true)} onBlur={() => setTimeout(() => setVOpen(false), 150)}
                        placeholder={dId && !villages ? 'Loading villages...' : 'Type the village'} />
                    {vOpen && vq.trim() && !vFound.some(v => same(v, vq)) && (
                        vFound.length ? <List label="Matching villages">{vFound.map(v => <Row key={v} onPick={() => { setVillage(v); setVOpen(false); }} title={v} sub={parish?.name || value.sub_county || value.district} />)}</List>
                            : villageList.length > 0 && <p className="m-0 mt-2 text-[13px] opacity-80">Not in the list. It will be saved as typed.</p>
                    )}
                </div>
            )}
            {!chosen && <button type="button" onClick={() => setTyped(true)} className="self-start bg-transparent border-0 p-0 cursor-pointer text-brand font-bold text-[13px]">Type the place myself</button>}
        </div>
    );
};

export default UgLocationPicker;
