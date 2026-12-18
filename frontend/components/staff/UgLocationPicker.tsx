import React, { useEffect, useMemo, useState } from 'react';

/**
 * District → Sub-county → Parish → Village pickers from Uganda's official lists (public/ug-locations, built by
 * scripts/build-ug-locations.mjs). The country list loads once (about 100 KB); a district's villages load only when
 * it is picked. A place missing from the lists can still be typed ("Not in the list").
 * Saves district, sub_county and village (the template's columns); the parish only narrows the village list.
 */
type Pair = [string, string];
interface Index { d: Pair[]; s: Record<string, Pair[]>; p: Record<string, Pair[]> }

let indexPromise: Promise<Index> | null = null;
const loadIndex = () => (indexPromise ||= fetch(`${import.meta.env.BASE_URL}ug-locations/index.json`).then(r => { if (!r.ok) throw new Error('no list'); return r.json(); }).catch(e => { indexPromise = null; throw e; }));
const villageCache: Record<string, Promise<Record<string, string[]>>> = {};
const loadVillages = (d: string) => (villageCache[d] ||= fetch(`${import.meta.env.BASE_URL}ug-locations/villages/${d}.json`).then(r => r.json()).catch(e => { delete villageCache[d]; throw e; }));

const OTHER = '__other__';
const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export interface UgPlace { district: string; sub_county: string; village: string }

const Level: React.FC<{
    id: string; label: string; value: string; options: string[]; disabled?: boolean; onChange: (v: string) => void; selectClass: string; labelClass: string; placeholder: string;
}> = ({ id, label, value, options, disabled, onChange, selectClass, labelClass, placeholder }) => {
    const known = !value || options.some(o => same(o, value));
    const [typing, setTyping] = useState(!known);
    useEffect(() => { if (value && !options.some(o => same(o, value)) && options.length) setTyping(true); }, [value, options]);
    return (
        <div>
            <label htmlFor={id} className={labelClass}>{label}</label>
            {typing ? (
                <div className="flex gap-2">
                    <input id={id} value={value} onChange={e => onChange(e.target.value)} placeholder={`Type the ${label.toLowerCase()}`} className={selectClass} autoComplete="off" />
                    {options.length > 0 && <button type="button" onClick={() => { setTyping(false); onChange(''); }} className="press shrink-0 px-3 rounded-[14px] bg-panel dark:bg-night-3 text-[13px] font-bold">List</button>}
                </div>
            ) : (
                <select id={id} value={options.find(o => same(o, value)) || ''} disabled={disabled}
                    onChange={e => { if (e.target.value === OTHER) { setTyping(true); onChange(''); } else onChange(e.target.value); }}
                    className={`${selectClass} disabled:opacity-50`}>
                    <option value="">{placeholder}</option>
                    {options.map(o => <option key={o} value={o}>{o}</option>)}
                    {!disabled && <option value={OTHER}>Not in the list (type it)</option>}
                </select>
            )}
        </div>
    );
};

const UgLocationPicker: React.FC<{ value: UgPlace; onChange: (v: UgPlace) => void; selectClass: string; labelClass: string; idPrefix?: string }> = ({ value, onChange, selectClass, labelClass, idPrefix = 'loc' }) => {
    const [index, setIndex] = useState<Index | null>(null);
    const [failed, setFailed] = useState(false);
    const [parish, setParish] = useState('');
    const [villages, setVillages] = useState<Record<string, string[]> | null>(null);
    useEffect(() => { loadIndex().then(setIndex, () => setFailed(true)); }, []);

    const dId = useMemo(() => index?.d.find(([, n]) => same(n, value.district))?.[0] || '', [index, value.district]);
    const subs = useMemo(() => (dId && index?.s[dId]) || [], [index, dId]);
    const sId = useMemo(() => subs.find(([, n]) => same(n, value.sub_county))?.[0] || '', [subs, value.sub_county]);
    const parishes = useMemo(() => (sId && index?.p[sId]) || [], [index, sId]);
    const pId = parishes.find(([, n]) => same(n, parish))?.[0] || '';
    useEffect(() => { setVillages(null); if (dId) loadVillages(dId).then(setVillages, () => setVillages({})); }, [dId]);
    const villageList = useMemo(() => {
        if (!villages) return [];
        if (pId) return villages[pId] || [];
        // no parish picked: every village of the sub-county
        return Array.from(new Set(parishes.flatMap(([id]) => villages[id] || []))).sort((a, b) => a.localeCompare(b));
    }, [villages, pId, parishes]);

    const names = (l: Pair[]) => l.map(([, n]) => n);
    const set = (patch: Partial<UgPlace>) => onChange({ ...value, ...patch });

    if (failed) {
        // The list could not load (offline on first use): plain boxes, as before
        return (
            <div className="grid sm:grid-cols-3 gap-4">
                {(['district', 'sub_county', 'village'] as const).map(k => (
                    <div key={k}><label htmlFor={`${idPrefix}-${k}`} className={labelClass}>{k === 'sub_county' ? 'Sub-county' : k === 'village' ? 'Village / cell' : 'District'}</label>
                        <input id={`${idPrefix}-${k}`} value={value[k]} onChange={e => set({ [k]: e.target.value })} className={selectClass} /></div>
                ))}
            </div>
        );
    }
    return (
        <div className="grid sm:grid-cols-2 gap-4">
            <Level id={`${idPrefix}-dist`} label="District" value={value.district} options={index ? names(index.d) : []} disabled={!index}
                placeholder={index ? 'Choose district' : 'Loading...'} onChange={v => { setParish(''); set({ district: v, sub_county: '', village: '' }); }} selectClass={selectClass} labelClass={labelClass} />
            <Level id={`${idPrefix}-sub`} label="Sub-county" value={value.sub_county} options={names(subs)} disabled={!value.district}
                placeholder={value.district ? 'Choose sub-county' : 'Choose a district first'} onChange={v => { setParish(''); set({ sub_county: v, village: '' }); }} selectClass={selectClass} labelClass={labelClass} />
            <Level id={`${idPrefix}-par`} label="Parish" value={parish} options={names(parishes)} disabled={!value.sub_county}
                placeholder={value.sub_county ? 'Choose parish (optional)' : 'Choose a sub-county first'} onChange={v => { setParish(v); set({ village: '' }); }} selectClass={selectClass} labelClass={labelClass} />
            <Level id={`${idPrefix}-vil`} label="Village" value={value.village} options={villageList} disabled={!value.sub_county}
                placeholder={value.sub_county ? (villages ? 'Choose village' : 'Loading villages...') : 'Choose a sub-county first'} onChange={v => set({ village: v })} selectClass={selectClass} labelClass={labelClass} />
        </div>
    );
};

export default UgLocationPicker;
