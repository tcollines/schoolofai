// Writes frontend/src/content/digitalTranscripts.ts (the Transcript tab) from the narration in course-script.mjs
import fs from 'node:fs';
import { LESSONS } from './course-script.mjs';
const fix = t => t.replace(/welile school of A I dot org/g, 'welileschoolofai.org').replace(/amina at gmail dot com/g, 'amina@gmail.com')
  .replace(/\bA I\b/g, 'AI').replace(/\bA T M\b/g, 'ATM').replace(/\bP seven\b/g, 'P7').replace(/primary seven/g, 'Primary 7');
const T = Object.fromEntries(LESSONS.map(L => [L.id, L.slides.map(s => fix(s.beats.join(' ')))]));
fs.writeFileSync('../../frontend/src/content/digitalTranscripts.ts', `// Spoken text of the Digital Literacy videos, generated from docs/digital-literacy/course-script.mjs (node transcripts.mjs).
// One paragraph per slide. Merged into getTranscript() in transcripts.ts.

export const DIGITAL_TRANSCRIPTS: Record<string, string[]> = ${JSON.stringify(T, null, 4)};
`);
