// Writes <courseDir>/beats.json (the narration of every video) for tts.py.  usage: node dump.mjs <courseDir>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const dir = path.resolve(process.argv[2]);
const { LESSONS } = await import(pathToFileURL(path.join(dir, 'course.mjs')).href);
fs.writeFileSync(path.join(dir, 'beats.json'), JSON.stringify(LESSONS.map(L => ({ id: L.id, n: L.n, beats: L.slides.map(s => s.beats) })), null, 1));
console.log(LESSONS.length, 'videos,', LESSONS.reduce((a, L) => a + L.slides.reduce((b, s) => b + s.beats.join(' ').split(/\s+/).length, 0), 0), 'words');
