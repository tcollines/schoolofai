// Writes beats.json (the narration of every video) for tts.py
import fs from 'node:fs';
import { LESSONS } from './course-script.mjs';
fs.writeFileSync('beats.json', JSON.stringify(LESSONS.map(L => ({ id: L.id, beats: L.slides.map(s => s.beats) })), null, 1));
console.log(LESSONS.length, 'lessons,', LESSONS.reduce((a, L) => a + L.slides.reduce((b, s) => b + s.beats.join(' ').split(/\s+/).length, 0), 0), 'words');
