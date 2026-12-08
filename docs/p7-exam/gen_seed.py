import json
from questions import A, B, C
q = lambda s: "$q$" + s + "$q$"
rows = []
pos = 1
for t, o, c in A:
    rows.append((pos, 'A', 'choice', t, json.dumps(o), str(c), 1, None, 0)); pos += 1
for t, v, r in B:
    rows.append((pos, 'B', 'truefalse', t, '[]', 'true' if v else 'false', 1, r or None, 0)); pos += 1
for t, m, ln, a in C:
    rows.append((pos, 'C', 'written', t, '[]', 'null', m, a, ln)); pos += 1
out = ["INSERT INTO public.exam_questions (exam_id, position, section, kind, prompt, options, correct, marks, model_answer, lines)\nSELECT e.id, v.position, v.section, v.kind, v.prompt, v.options::jsonb, v.correct::jsonb, v.marks, v.model_answer, v.lines\nFROM public.exams e, (VALUES"]
out.append(",\n".join(f"  ({p}, '{s}', '{k}', {q(t)}, {q(o)}, '{c}', {m}, {q(a) if a else 'NULL'}, {ln})" for p, s, k, t, o, c, m, a, ln in rows))
out.append(") AS v(position, section, kind, prompt, options, correct, marks, model_answer, lines)\nWHERE e.slug = 'p7-computers-internet-ai'\n  AND NOT EXISTS (SELECT 1 FROM public.exam_questions x WHERE x.exam_id = e.id);")
open('seed.sql', 'w').write("\n".join(out) + "\n")
print(len(rows), 'questions')
