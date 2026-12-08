import html, subprocess, os
H = html.escape
from questions import A, B, C
TOTAL = len(A)+len(B)+sum(c[1] for c in C)

CSS = """
@page { size: A4; margin: 14mm 15mm; }
* { box-sizing: border-box; }
body { font-family: 'Helvetica Neue', Arial, sans-serif; color:#1c1917; font-size:14.5px; line-height:1.4; margin:0; }
h1 { font-size:26px; margin:0; letter-spacing:-0.5px; }
.top { display:flex; justify-content:space-between; align-items:flex-start; border-bottom:3px solid #5b32c4; padding-bottom:8px; margin-bottom:10px; }
.sub { color:#5b32c4; font-weight:700; font-size:13px; margin-top:2px; }
.box { text-align:right; font-size:13px; color:#57534e; }
.fields { display:grid; grid-template-columns: 2fr 1fr 1fr; gap:10px; margin:8px 0 10px; font-size:13px; }
.f { border-bottom:1.5px solid #44403c; padding-bottom:2px; min-height:22px; color:#57534e; }
.rules { background:#f5f3ff; border-radius:8px; padding:8px 12px; font-size:13px; margin-bottom:6px; }
h2 { font-size:16px; margin:14px 0 4px; background:#5b32c4; color:#fff; padding:5px 10px; border-radius:6px; display:flex; justify-content:space-between; }
h2 span { font-weight:500; font-size:13px; }
.q { margin:8px 0 0; break-inside:avoid; }
.q b.n { display:inline-block; min-width:26px; }
.opts { display:grid; grid-template-columns:1fr 1fr; gap:3px 14px; margin:3px 0 0 26px; }
.opts div { font-size:14px; }
.tf { margin:3px 0 0 26px; font-weight:700; }
.line { border-bottom:1px solid #78716c; height:25px; margin-left:26px; }
.mk { float:right; font-size:12px; color:#78716c; font-weight:600; }
.ans { color:#047857; font-weight:700; }
.note { background:#ecfdf5; border-left:4px solid #10b981; padding:5px 9px; margin:3px 0 0 26px; font-size:13px; }
.foot { margin-top:14px; text-align:center; font-weight:700; color:#5b32c4; }
table { border-collapse:collapse; width:100%; margin-top:8px; font-size:13px; }
td, th { border:1px solid #a8a29e; padding:6px 8px; text-align:left; }
th { background:#f5f3ff; }
"""
def head(title, sub, key=False):
    s = f"""<div class="top"><div><h1>{H(title)}</h1><div class="sub">{H(sub)}</div></div>
<div class="box"><b>Welile School of AI</b><br>Total: {TOTAL} marks<br>Time: 45 minutes</div></div>"""
    if not key:
        s += """<div class="fields"><div class="f">Name:</div><div class="f">Class: P7</div><div class="f">Date:</div></div>
<div class="rules"><b>Instructions:</b> Answer all 20 questions. Choose the right answer, circle TRUE or FALSE, or write your own answer. Use your own words. Good luck!</div>"""
    return s
L = "ABCD"
def exam():
    o = head("Computers, the Internet and AI", "P7 holiday course · End of course exam")
    n = 1
    o += f"<h2>Section A: Choose the right answer <span>10 questions · 1 mark each</span></h2>"
    for q, opts, c in A:
        o += f'<div class="q"><b class="n">{n}.</b>{H(q)}<div class="opts">' + "".join(f"<div><b>{L[i]}.</b> {H(t)}</div>" for i, t in enumerate(opts)) + "</div></div>"; n += 1
    o += f"<h2>Section B: True or False <span>5 questions · 1 mark each</span></h2>"
    for s, t, r in B:
        o += f'<div class="q"><b class="n">{n}.</b>{H(s)}<div class="tf">TRUE &nbsp;&nbsp;&nbsp;&nbsp; FALSE</div></div>'; n += 1
    o += f"<h2>Section C: Write your answer <span>5 questions · 2 marks each</span></h2>"
    for q, m, ln, a in C:
        o += f'<div class="q"><span class="mk">({m} marks)</span><b class="n">{n}.</b>{H(q)}</div>' + '<div class="line"></div>' * ln; n += 1
    o += '<div class="foot">End of exam. Check your answers. Well done!</div>'
    return o
def key():
    o = head("Marking guide", "P7 holiday course · End of course exam · For the teacher only", True)
    n = 1
    o += "<h2>Section A <span>1 mark each</span></h2>"
    o += "<table><tr><th>No.</th><th>Answer</th></tr>" + "".join(f"<tr><td>{i+1}</td><td><b>{L[c]}.</b> {H(opts[c])}</td></tr>" for i, (q, opts, c) in enumerate(A)) + "</table>"
    n = len(A) + 1
    o += "<h2>Section B <span>1 mark each</span></h2><table><tr><th>No.</th><th>Answer</th><th>Why</th></tr>"
    for s, t, r in B:
        o += f"<tr><td>{n}</td><td><b>{'TRUE' if t else 'FALSE'}</b></td><td>{H(r) if r else H(s)}</td></tr>"; n += 1
    o += "</table><h2>Section C <span>2 marks each. Accept any sensible answer in the child's own words.</span></h2><table><tr><th>No.</th><th>Marking</th></tr>"
    for q, m, ln, a in C:
        o += f"<tr><td>{n}</td><td><b>{H(q)}</b><br>{H(a)}</td></tr>"; n += 1
    o += f"</table><h2>Grading <span>Total {TOTAL} marks</span></h2><table><tr><th>Marks</th><th>%</th><th>Grade</th></tr>"
    for lo, hi, g in [(23, 25, "Excellent (A)"), (19, 22, "Very good (B)"), (15, 18, "Good (C)"), (11, 14, "Fair (D)"), (0, 10, "Needs help: go over the lessons again")]:
        o += f"<tr><td>{lo} to {hi}</td><td>{round(lo/TOTAL*100)}% to {round(hi/TOTAL*100)}%</td><td>{g}</td></tr>"
    o += "</table>"
    return o
def build(name, body):
    p = f"{name}.html"; open(p, "w").write(f"<!doctype html><meta charset=utf-8><style>{CSS}</style>{body}")
    chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    subprocess.run([chrome, "--headless=new", "--no-sandbox", "--disable-gpu", f"--user-data-dir=/tmp/p7exam-{name}", "--no-pdf-header-footer", f"--print-to-pdf={os.path.abspath(name)}.pdf", "file://" + os.path.abspath(p)], check=True, timeout=90, capture_output=True)
build("P7-Exam-Computers-Internet-AI", exam())
build("P7-Exam-Marking-Guide", key())
print("total marks", TOTAL)
