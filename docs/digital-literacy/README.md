# Digital Literacy course: how the videos are built

Free course `digital-literacy` (Welcome + 6 lessons, about 40 minutes of video, about 1½ hours in all).
Written for P7 pupils and anyone who has never used a computer; ends with a first look at AI.

| File | What it is |
|------|------------|
| `course-script.mjs` | Every slide and every word of narration. Edit here. |
| `dump.mjs` | Writes `beats.json` (the narration) for the voice step. |
| `tts.py` | Speaks each beat (Microsoft neural voice `en-US-AvaMultilingualNeural`, 14% slower, slightly lower pitch), joins beats with calm pauses, masters the result (EQ, de-ess, compression, -16 LUFS / -1.5 dBTP). Writes `work/<id>.wav` and beat times `work/<id>.json`. |
| `build.mjs` | Renders one 1080p slide frame per beat with Chrome, times them to the narration, encodes `frontend/public/video/<id>.mp4`, the audio-only `audio/<id>.m4a` and the thumbnail `thumb/<id>.jpg`. |
| `transcripts.mjs` | Writes `frontend/src/content/digitalTranscripts.ts` (Transcript tab). |
| `hero.mjs` | The course feature image `frontend/public/hero/digital-literacy.webp`. Replace it with a photo any time (same file name, about 1200x900). |
| `final_questions.py` | The 30-question final pool; prints the migration `supabase/migrations/20261215000000_digital_literacy.sql`. |

Rebuild one lesson after editing its script:

```
node dump.mjs
python tts.py <ffmpeg> d3-l1            # needs: pip install edge-tts (internet)
CHROME=<chrome binary> node build.mjs <ffmpeg> ../../frontend/public d3-l1
node transcripts.mjs
```

Course content shown on the site (summaries, key points, quizzes) is in `frontend/src/content/digitalLiteracy.ts`
(copy kept in `admin-portal/src/content/`). If a lesson's length changes, update its `minutes` there.
