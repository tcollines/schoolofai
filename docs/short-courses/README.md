# Short free courses (engine)

Short certified courses built on the same engine as AI Fundamentals, Gemini and Digital Literacy:

| Folder | Slug | Cert prefix | Lessons |
|---|---|---|---|
| chatgpt | chatgpt-essentials | CHAT | 6 |
| meta-ai | meta-ai | META | 6 |
| digital-marketing | digital-marketing | DMKT | 12 |
| stay-safe | stay-safe-online | SAFE | 6 |
| get-hired | get-hired-with-ai | HIRE | 6 |
| study-smarter | study-smarter-with-ai | STDY | 6 |
| small-business | small-business-with-ai | BUSN | 6 |
| teachers | ai-for-teachers | TEAC | 6 |
| farming | farming-with-ai | FARM | 6 |
| family-money | family-money-and-savings | MONY | 6 |
| office-skills | office-skills-with-ai | OFIS | 6 |
| short-videos | short-videos-with-ai | VIDS | 6 |
| smartphone | smartphone-skills | PHON | 6 |
| healthy-family | healthy-family-with-ai | HLTH | 6 |
| parents | ai-for-parents | PRNT | 6 |
| letters-forms | letters-forms-and-contracts | FORM | 6 |
| essays-research | essays-and-research | ESSY | 6 |
| languages | learn-languages-with-ai | LANG | 6 |
| presentations | presentations-with-ai | PRES | 6 |
| business-plan | business-plan-and-pitch | PLAN | 6 |
| customer-service | customer-service-with-ai | CUST | 6 |
| earn-with-ai | earn-with-ai | EARN | 6 |
| ai-tools | ai-tools-and-privacy | TOOL | 6 |
| clinics | ai-for-clinics-and-pharmacies | CLIN | 6 |
| family-events | plan-family-events | EVNT | 6 |
| posters | posters-and-ads-with-ai | POST | 6 |
| grants | grants-and-proposals | GRNT | 6 |
| accountants | ai-for-accountants | ACCT | 6 |
| legal-assistants | ai-for-legal-assistants | LEGL | 6 |
| journalists | ai-for-journalists | JOUR | 6 |
| website | build-a-website | WEBS | 6 |
| automate | automate-your-work | AUTO | 6 |

Each course is one source file, `<folder>/course.mjs` (META, MODULES with quizzes, LESSONS with slides and spoken beats, FINAL pool of 30+ questions, kept in the gitignored `<folder>/final.private.mjs` because this repository is public). Everything else is generated from it.

## Rebuild one course

Needs Python with `edge-tts` and `imageio-ffmpeg` (for an ffmpeg with libx264 and loudnorm), Google Chrome, and `playwright-core` (repo root node_modules).

```bash
export PY=/path/to/venv/bin/python FF=/path/to/ffmpeg CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
docs/short-courses/engine/run.sh get-hired            # all lessons
docs/short-courses/engine/run.sh get-hired gh3-l1     # one lesson
```

`run.sh` does: `dump.mjs` (beats.json) → `tts.py` (narration: one narrator per course, Ava or Andrew per COURSE_VOICE in tts.py, slowed, level-matched, mastered to -16 LUFS) → `build.mjs` (slide frames in Chrome, then `frontend/public/video|audio|thumb/<id>`) → `gen.mjs`.

`gen.mjs` writes `frontend/src/content/<file>.ts`, the admin copy in `admin-portal/src/content/`, the transcripts file, and `<folder>/migration.sql` (certificate rule plus final question pool; gitignored, apply it to the live database by hand). Lesson minutes come from the rendered audio.

Cover images: `engine/hero.mjs <outDir>` renders PNGs, converted to `frontend/public/hero/<slug>.webp`.

## Wiring (done once per course)

- `frontend/src/content/courses.ts` (COURSE_DEFS) and `admin-portal/src/content/courses.ts` (ADMIN_COURSES)
- `frontend/src/content/transcripts.ts` (getTranscript)
- Live DB: `supabase/migrations/20261216000000_five_short_courses.sql` (all five migration.sql files plus `admin_free_courses_summary()` for the COO and CEO desks)
