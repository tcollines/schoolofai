// Turns one course source (<courseDir>/course.mjs) into everything the site needs:
//   frontend/src/content/<file>.ts             course page, outline, notes, try-it tasks, glossary, lesson quizzes
//   admin-portal/src/content/<file>.ts         the same file for the admin console
//   frontend/src/content/<file>Transcripts.ts  the Transcript tab (spoken text, one paragraph per slide)
//   <courseDir>/migration.sql                  certificate rule + 30-question final pool (answers stay on the server)
// Lesson minutes come from the narration (work/<id>.json) when it exists.
// usage: node gen.mjs <courseDir>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = path.resolve(process.argv[2]);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..');
const { META, MODULES, LESSONS, FINAL } = await import(pathToFileURL(path.join(dir, 'course.mjs')).href);
const P = META.prefix;
const J = v => JSON.stringify(v);
const minutesOf = L => {
    const f = path.join(dir, 'work', `${L.id}.json`);
    if (fs.existsSync(f)) return Math.max(1, Math.round(JSON.parse(fs.readFileSync(f, 'utf8')).total / 60));
    return Math.max(1, Math.round(L.slides.reduce((a, s) => a + s.beats.join(' ').split(/\s+/).length, 0) / 135));
};
const lesson = n => LESSONS.find(L => L.n === n);
const nLessons = LESSONS.filter(L => L.n > 0).length;
const fixText = t => (META.spokenToWritten || []).reduce((s, [a, b]) => s.replace(new RegExp(a, 'g'), b), t.replace(/\bA I\b/g, 'AI'));

// ---------------------------------------------------------------- checks
const seen = new Set();
for (const L of LESSONS) { if (seen.has(L.id)) throw new Error('dup ' + L.id); seen.add(L.id); }
const check = (qs, where) => qs.forEach(([t, o, c, e]) => { if (!(c >= 0 && c < o.length) || !t || !e) throw new Error(`bad question in ${where}: ${t}`); });
MODULES.forEach((m, i) => check(m.quiz, `module ${i + 1}`));
check(FINAL, 'final');
if (FINAL.length < 30) throw new Error(`final pool has ${FINAL.length} questions, need 30`);
const covered = MODULES.flatMap(m => m.lessons).sort((a, b) => a - b);
if (J(covered) !== J(LESSONS.filter(L => L.n > 0).map(L => L.n))) throw new Error('modules do not cover every lesson once');

// ---------------------------------------------------------------- items
const videoItem = L => {
    const it = { id: L.id, kind: 'video', title: L.n === 0 ? L.title : `Lesson ${L.n}: ${L.title}`, minutes: minutesOf(L), videoUrl: `/video/${L.id}.mp4`, audioUrl: `/audio/${L.id}.m4a` };
    if (L.summary) it.summary = L.summary;
    if (L.points) it.points = L.points;
    if (L.tryIt) it.tryIt = L.tryIt;
    if (L.glossary) it.glossary = L.glossary.map(([term, meaning, example]) => ({ term, meaning, example }));
    return it;
};
const quizCount = MODULES.length;
const guide = {
    id: `${P}0-guide`, kind: 'reading', title: 'How the course and certificate work', minutes: 2,
    summary: 'Everything you need to know before you start.',
    points: META.guidePoints || [
        'Watch one lesson, then do the short "Try it" task under it. Doing is how the skill sticks.',
        'A lesson counts as done when you watch at least 90% of the video.',
        `There ${quizCount === 1 ? 'is a short quiz' : `are ${quizCount} short quizzes`} along the way. You need 70% to pass and can retake ${quizCount === 1 ? 'it' : 'each one'} as often as you like.`,
        'The final assessment has 20 questions drawn from a larger pool and needs 80% to pass. You can try 3 times in 24 hours.',
        'Your certificate is issued the moment you pass, carries a unique ID, and anyone can check it on our verify page.',
        'Using little data? Turn on Data saver in the player, or switch to Audio only. Every lesson also has written notes and a transcript.'
    ]
};
const modules = [{ id: 'm0', number: 0, title: 'Welcome', blurb: META.welcomeBlurb || 'Who the course is for, what you will learn, and how to earn the certificate.', items: [videoItem(lesson(0)), guide] }];
MODULES.forEach((m, i) => {
    const k = i + 1;
    const items = m.lessons.map(n => videoItem(lesson(n)));
    const first = m.lessons[0], last = m.lessons[m.lessons.length - 1];
    items.push({
        id: `${P}q${k}`, kind: 'quiz', title: `Quiz: ${first === last ? `Lesson ${first}` : m.lessons.length === 2 ? `Lessons ${first} and ${last}` : `Lessons ${first} to ${last}`}`, minutes: 5,
        questions: m.quiz.map(([text, options, correct, explanation], x) => ({ id: `${P}q${k}-${x + 1}`, text, options, correct, explanation }))
    });
    modules.push({ id: `m${k}`, number: k, title: m.title, blurb: m.blurb, items });
});
const allItems = modules.flatMap(m => m.items);
const videoMin = allItems.filter(i => i.kind === 'video').reduce((a, i) => a + i.minutes, 0);
const totalMinutes = META.totalMinutes || Math.round((videoMin + nLessons * 6 + quizCount * 5 + 2 + 15) / 5) * 5;

const COURSE = {
    slug: META.slug, title: META.title, short: META.short, tagline: META.tagline,
    hours: META.hours, totalMinutes, level: META.level, language: 'English', sponsor: 'Welile Technologies', unit: 'lesson',
    heroTitle: META.heroTitle, trailerUrl: `/video/${P}0-l1.mp4`, trailerPoster: `/thumb/${P}0-l1.jpg`, trailerWide: true,
    quizNote: META.quizNote || (MODULES.every(m => m.lessons.length === 2) ? 'A short quiz after every two lessons, then the final assessment.' : 'A short quiz after each part, then the final assessment.'),
    passModule: 70, passFinal: 80, finalQuestions: 20, finalAttemptsPer24h: 3,
    outcomes: META.outcomes, audience: META.audience, faq: META.faq,
    signatories: [
        { name: 'Collines Tumwine', title: 'CEO, Welile School of AI', signatureUrl: '' },
        { name: 'Benjamin Muhangzi', title: 'CEO, Welile Technologies', signatureUrl: '' }
    ]
};

const ts = `// ${META.title}
// GENERATED from docs/short-courses/${path.basename(dir)}/course.mjs by docs/short-courses/engine/gen.mjs. Edit the source, then re-run gen.
// Free course by Welile School of AI on the same engine as AI Fundamentals: narrated slide videos, a quiz after each part,
// a server-marked final assessment and a verifiable certificate (prefix ${META.cert}).
// The final assessment questions and answers live ONLY on the server (learn_final_questions), never in this file.

import type { CourseModuleDef } from './aiFundamentals';

export const COURSE = ${JSON.stringify(COURSE, null, 4)};

export const MODULES: CourseModuleDef[] = ${JSON.stringify(modules, null, 4)};
`;
fs.writeFileSync(path.join(ROOT, 'frontend/src/content', `${META.file}.ts`), ts);
fs.writeFileSync(path.join(ROOT, 'admin-portal/src/content', `${META.file}.ts`), ts);

// ---------------------------------------------------------------- transcripts
const T = Object.fromEntries(LESSONS.map(L => [L.id, L.slides.map(s => fixText(s.beats.join(' ')))]));
fs.writeFileSync(path.join(ROOT, 'frontend/src/content', `${META.file}Transcripts.ts`), `// Spoken text of the ${META.short} videos, generated from docs/short-courses/${path.basename(dir)}/course.mjs (engine/gen.mjs).
// One paragraph per slide. Merged into getTranscript() in transcripts.ts.

export const ${META.transcriptsName}: Record<string, string[]> = ${JSON.stringify(T, null, 4)};
`);

// ---------------------------------------------------------------- migration
let seed = 7;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const d = s => '$fq$' + s + '$fq$';
const rows = FINAL.map(([t, o, c, e], i) => {
    const ans = o[c]; const opts = [...o];
    for (let x = opts.length - 1; x > 0; x--) { const y = Math.floor(rnd() * (x + 1)); [opts[x], opts[y]] = [opts[y], opts[x]]; }
    return `    ('${META.slug}', '${P}f${String(i + 1).padStart(2, '0')}', ${i + 1}, ${d(t)}, ${d(J(opts))}::jsonb, ${opts.indexOf(ans)}, ${d(e)})`;
});
const req = [...allItems.map(i => i.id), 'final'];
fs.writeFileSync(path.join(dir, 'migration.sql'), `-- ${META.title} (slug ${META.slug}, certificate prefix ${META.cert})
-- 1. certificate rule: every lesson, the guide, every lesson quiz and the final
-- 2. final assessment pool (${FINAL.length} questions, 20 drawn per attempt, answers stay on the server)
INSERT INTO public.learn_course_requirements (course_slug, course_title, required_item_ids, cert_prefix)
VALUES ('${META.slug}', ${d(META.title)}, ARRAY[${req.map(i => `'${i}'`).join(',')}], '${META.cert}')
ON CONFLICT (course_slug) DO UPDATE SET course_title = EXCLUDED.course_title, required_item_ids = EXCLUDED.required_item_ids, cert_prefix = EXCLUDED.cert_prefix;

INSERT INTO public.learn_final_questions (course_slug, id, position, text, options, correct, explanation)
VALUES
${rows.join(',\n')}
ON CONFLICT (course_slug, id) DO UPDATE SET position = EXCLUDED.position, text = EXCLUDED.text, options = EXCLUDED.options, correct = EXCLUDED.correct, explanation = EXCLUDED.explanation;
`);
console.log(META.slug, '·', nLessons, 'lessons ·', videoMin, 'min of video ·', totalMinutes, 'min in all ·', req.length - 1, 'required items + final');
