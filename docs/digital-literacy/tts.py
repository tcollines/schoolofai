# Narration for the Digital Literacy videos.
# Reads beats.json (from dump.mjs), speaks every beat with a calm neural voice, joins the beats with
# unhurried pauses, then masters the result (clean-up EQ, gentle de-essing, two-stage compression,
# loudness to -16 LUFS / -1.5 dBTP). Writes work/<id>.wav (master) and work/<id>.json (beat start times).
# usage: python tts.py <ffmpeg> [lesson ids...]
import asyncio, json, os, re, subprocess, sys, edge_tts

FF = sys.argv[1]
ONLY = set(sys.argv[2:])
VOICE = 'en-US-AvaMultilingualNeural'   # warm, caring teaching voice
RATE = '-14%'                            # slower than normal speech, easy to follow for young learners
PITCH = '-2Hz'                           # a touch lower and softer
GAP_BEAT, GAP_SLIDE, LEAD, TAIL = 0.7, 1.3, 0.8, 2.0

os.makedirs('work/tts', exist_ok=True)
lessons = json.load(open('beats.json'))

def dur(path):
    out = subprocess.run([FF, '-hide_banner', '-i', path, '-f', 'null', '-'], capture_output=True, text=True).stderr
    h, m, s = re.findall(r'time=(\d+):(\d+):([\d.]+)', out)[-1]
    return int(h) * 3600 + int(m) * 60 + float(s)

async def speak(text, path):
    if os.path.exists(path) and os.path.getsize(path) > 1000: return
    for attempt in range(4):
        try:
            await edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH).save(path); return
        except Exception as e:
            print('retry', path, e); await asyncio.sleep(2 + attempt * 3)
    raise SystemExit('tts failed ' + path)

MASTER = ("highpass=f=70,lowpass=f=12000,"
          "equalizer=f=180:t=q:w=0.9:g=1.5,equalizer=f=3000:t=q:w=1.2:g=-1,equalizer=f=7000:t=q:w=1:g=-2.5,"
          "deesser=i=0.35,acompressor=threshold=0.05:ratio=2.5:attack=12:release=220:makeup=2,"
          "alimiter=limit=0.9")

async def main():
    for L in lessons:
        lid = L['id']
        if ONLY and lid not in ONLY: continue
        files, starts, t = [], [], LEAD
        for si, beats in enumerate(L['beats']):
            row = []
            for bi, text in enumerate(beats):
                p = f'work/tts/{lid}_{si:02d}_{bi:02d}.mp3'
                await speak(text, p)
                d = dur(p)
                row.append(round(t, 3))
                last = bi == len(beats) - 1
                gap = (GAP_SLIDE if si < len(L['beats']) - 1 else TAIL) if last else GAP_BEAT
                files.append((p, gap)); t += d + gap
            starts.append(row)
        raw = f'work/{lid}_raw.wav'
        # join: lead-in silence, then each beat padded with its pause
        lst = []
        sil = f'work/tts/_lead.wav'
        subprocess.run([FF, '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f'anullsrc=r=24000:cl=mono', '-t', str(LEAD), sil], check=True)
        lst.append(sil)
        for i, (p, gap) in enumerate(files):
            w = p.replace('.mp3', f'_p.wav')
            subprocess.run([FF, '-y', '-loglevel', 'error', '-i', p, '-af', f'aresample=24000,apad=pad_dur={gap}', '-ac', '1', w], check=True)
            lst.append(w)
        open(f'work/{lid}_list.txt', 'w').write(''.join(f"file '{os.path.abspath(x)}'\n" for x in lst))
        subprocess.run([FF, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'work/{lid}_list.txt', '-c', 'copy', raw], check=True)
        # master: shape, then two-pass loudness normalisation
        pre = f'work/{lid}_pre.wav'
        subprocess.run([FF, '-y', '-loglevel', 'error', '-i', raw, '-af', MASTER, '-ar', '48000', '-ac', '1', pre], check=True)
        m = subprocess.run([FF, '-hide_banner', '-i', pre, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
        js = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
        ln = (f"loudnorm=I=-16:TP=-1.5:LRA=9:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}"
              f":measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
        subprocess.run([FF, '-y', '-loglevel', 'error', '-i', pre, '-af', ln, '-ar', '48000', '-ac', '1', f'work/{lid}.wav'], check=True)
        total = round(dur(f'work/{lid}.wav'), 3)
        json.dump({'id': lid, 'starts': starts, 'total': total}, open(f'work/{lid}.json', 'w'))
        print(lid, 'beats', len(files), 'total', total)

asyncio.run(main())
