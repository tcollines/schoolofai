# Narration for the short courses (docs/short-courses/<course>/course.mjs).
# One calm narrator per course (female Ava or male Andrew, see COURSE_VOICE). Every beat is spoken slower than normal, levelled so both
# voices sit at the same loudness, joined with unhurried pauses, then mastered (clean-up EQ, gentle de-essing,
# two-stage compression, loudness to -16 LUFS / -1.5 dBTP). Writes work/<id>.wav and work/<id>.json (beat start times).
# usage: python tts.py <courseDir> <ffmpeg> [lesson ids...]     (run `node engine/dump.mjs <courseDir>` first)
import asyncio, json, os, re, subprocess, sys, edge_tts

CDIR, FF = sys.argv[1], sys.argv[2]
ONLY = set(sys.argv[3:])
VOICES = [('en-US-AvaMultilingualNeural', '-18%', '-2Hz'),      # warm, caring
          ('en-US-AndrewMultilingualNeural', '-16%', '-2Hz')]   # warm, steady
GAP_BEAT, GAP_SLIDE, LEAD, TAIL = 0.75, 1.4, 0.8, 2.0
os.chdir(CDIR)
os.makedirs('work/tts', exist_ok=True)
lessons = json.load(open('beats.json'))
sem = asyncio.Semaphore(8)

def dur(path):
    out = subprocess.run([FF, '-hide_banner', '-i', path, '-f', 'null', '-'], capture_output=True, text=True).stderr
    h, m, s = re.findall(r'time=(\d+):(\d+):([\d.]+)', out)[-1]
    return int(h) * 3600 + int(m) * 60 + float(s)

def mean_db(path):
    out = subprocess.run([FF, '-hide_banner', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'mean_volume: (-?[\d.]+) dB', out)[-1])

# One narrator for a whole course (never mixed inside a course); courses alternate female and male.
COURSE_VOICE = {'chatgpt': 0, 'meta-ai': 1, 'digital-marketing': 0, 'stay-safe': 1, 'get-hired': 0, 'study-smarter': 1, 'small-business': 0,
                'teachers': 0, 'farming': 1, 'family-money': 0, 'office-skills': 1, 'short-videos': 0,
                'smartphone': 1, 'healthy-family': 0, 'parents': 1, 'letters-forms': 0, 'essays-research': 1,
                'languages': 0, 'presentations': 1, 'business-plan': 0, 'customer-service': 1, 'earn-with-ai': 0,
                'ai-tools': 1, 'clinics': 0, 'family-events': 1, 'posters': 0, 'grants': 1,
                'accountants': 0, 'legal-assistants': 1, 'journalists': 0, 'website': 1, 'automate': 0}

def voice_of(L, si):
    return VOICES[COURSE_VOICE.get(os.path.basename(os.path.normpath(CDIR)), 0)]

async def speak(text, path, v):
    if os.path.exists(path) and os.path.getsize(path) > 1000: return
    async with sem:
        for attempt in range(6):
            try:
                await edge_tts.Communicate(text, v[0], rate=v[1], pitch=v[2]).save(path); return
            except Exception as e:
                print('retry', path, e, flush=True); await asyncio.sleep(2 + attempt * 4)
    raise SystemExit('tts failed ' + path)

MASTER = ("highpass=f=70,lowpass=f=12000,"
          "equalizer=f=180:t=q:w=0.9:g=1.5,equalizer=f=3000:t=q:w=1.2:g=-1,equalizer=f=7000:t=q:w=1:g=-2.5,"
          "deesser=i=0.35,acompressor=threshold=0.05:ratio=2.5:attack=12:release=220:makeup=2,"
          "alimiter=limit=0.9")

async def main():
    todo = [L for L in lessons if not ONLY or L['id'] in ONLY]
    jobs = []
    for L in todo:
        for si, beats in enumerate(L['beats']):
            for bi, text in enumerate(beats):
                jobs.append(speak(text, f"work/tts/{L['id']}_{si:02d}_{bi:02d}.mp3", voice_of(L, si)))
    await asyncio.gather(*jobs)
    for L in todo:
        lid = L['id']
        files, starts, t = [], [], LEAD
        for si, beats in enumerate(L['beats']):
            row = []
            for bi, text in enumerate(beats):
                p = f'work/tts/{lid}_{si:02d}_{bi:02d}.mp3'
                d = dur(p)
                row.append(round(t, 3))
                last = bi == len(beats) - 1
                gap = (GAP_SLIDE if si < len(L['beats']) - 1 else TAIL) if last else GAP_BEAT
                files.append((p, gap)); t += d + gap
            starts.append(row)
        lst = []
        sil = 'work/tts/_lead.wav'
        subprocess.run([FF, '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(LEAD), sil], check=True)
        lst.append(sil)
        for p, gap in files:
            w = p.replace('.mp3', '_p.wav')
            g = max(-6.0, min(6.0, -20.0 - mean_db(p)))   # level every beat to the same speaking loudness
            subprocess.run([FF, '-y', '-loglevel', 'error', '-i', p, '-af', f'aresample=24000,volume={g:.2f}dB,apad=pad_dur={gap}', '-ac', '1', w], check=True)
            lst.append(w)
        open(f'work/{lid}_list.txt', 'w').write(''.join(f"file '{os.path.abspath(x)}'\n" for x in lst))
        raw = f'work/{lid}_raw.wav'
        subprocess.run([FF, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'work/{lid}_list.txt', '-c', 'copy', raw], check=True)
        pre = f'work/{lid}_pre.wav'
        subprocess.run([FF, '-y', '-loglevel', 'error', '-i', raw, '-af', MASTER, '-ar', '48000', '-ac', '1', pre], check=True)
        m = subprocess.run([FF, '-hide_banner', '-i', pre, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
        js = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
        ln = (f"loudnorm=I=-16:TP=-1.5:LRA=9:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}"
              f":measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
        subprocess.run([FF, '-y', '-loglevel', 'error', '-i', pre, '-af', ln, '-ar', '48000', '-ac', '1', f'work/{lid}.wav'], check=True)
        total = round(dur(f'work/{lid}.wav'), 3)
        json.dump({'id': lid, 'starts': starts, 'total': total}, open(f'work/{lid}.json', 'w'))
        for x in (raw, pre): os.remove(x)
        print(lid, 'beats', len(files), 'total', total, flush=True)

asyncio.run(main())
