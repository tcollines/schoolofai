// Builds frontend/public/ug-locations/ from the ug-locale package data (ISC licence; Uganda districts, counties,
// sub-counties, parishes and villages, as listed on the Uganda passport portal). Run once when the data changes:
//   node scripts/build-ug-locations.mjs <folder with districts.json counties.json subcounties.json parishes.json villages.json>
// Output: index.json (districts, their sub-counties, their parishes) and villages/<district id>.json, loaded only when
// an agent picks that district, so a phone never downloads the whole country.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const src = process.argv[2];
if (!src) { console.error('Give the folder with the ug-locale JSON files.'); process.exit(1); }
const read = n => JSON.parse(fs.readFileSync(path.join(src, `${n}.json`), 'utf8'));
const KEEP_UPPER = new Set(['TC', 'HQ', 'II', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX', 'XI', 'XII', 'A', 'B', 'C', 'D']);
const nice = s => String(s).trim().replace(/\s+/g, ' ').toLowerCase().split(' ').map(w => {
    const u = w.toUpperCase();
    if (KEEP_UPPER.has(u.replace(/[^A-Z]/g, ''))) return u;
    return w.replace(/(^|[-'(/])([a-z])/g, (_, a, b) => a + b.toUpperCase());
}).join(' ');
const byName = (a, b) => a[1].localeCompare(b[1]);
const districts = read('districts'), counties = read('counties'), subs = read('subcounties'), parishes = read('parishes'), villages = read('villages');
const countyDistrict = Object.fromEntries(counties.map(c => [c.id, c.district]));
const out = { source: 'ug-locale (passports.go.ug lists)', d: districts.map(d => [d.id, nice(d.name)]).sort(byName), s: {}, p: {} };
const subDistrict = {};
// The same sub-county name can appear under two counties of one district: show it once and merge its parishes.
const subAlias = {}, seen = {};
for (const s of subs) {
    const d = countyDistrict[s.county]; if (!d) continue;
    const key = `${d}|${nice(s.name)}`;
    if (seen[key]) { subAlias[s.id] = seen[key]; subDistrict[s.id] = d; continue; }
    seen[key] = s.id; subDistrict[s.id] = d; (out.s[d] ||= []).push([s.id, nice(s.name)]);
}
const parishDistrict = {};
for (const p of parishes) { const d = subDistrict[p.subcounty]; if (!d) continue; parishDistrict[p.id] = d; (out.p[subAlias[p.subcounty] || p.subcounty] ||= []).push([p.id, nice(p.name)]); }
Object.values(out.s).forEach(l => l.sort(byName)); Object.values(out.p).forEach(l => l.sort(byName));
const vill = {};
for (const v of villages) { const d = parishDistrict[v.parish]; if (!d) continue; ((vill[d] ||= {})[v.parish] ||= []).push(nice(v.name)); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'frontend', 'public', 'ug-locations');
fs.rmSync(root, { recursive: true, force: true });
fs.mkdirSync(path.join(root, 'villages'), { recursive: true });
fs.writeFileSync(path.join(root, 'index.json'), JSON.stringify(out));
for (const [d, m] of Object.entries(vill)) { Object.values(m).forEach(l => l.sort((a, b) => a.localeCompare(b))); fs.writeFileSync(path.join(root, 'villages', `${d}.json`), JSON.stringify(m)); }
console.log(`districts ${out.d.length}, sub-counties ${Object.values(out.s).flat().length}, parishes ${Object.values(out.p).flat().length}, village files ${Object.keys(vill).length}`);
