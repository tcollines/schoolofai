import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { supabase } from '../../src/lib/supabaseClient';
import { setReturnTo } from '../../src/lib/returnTo';
import { PAPER, INK, MUTED, CARD, BTN_PRIMARY, ThemeButton, Logo } from '../learn/learnUi';

interface Q { id: string; section?: string; kind: 'choice' | 'truefalse' | 'written'; prompt: string; options: string[]; marks: number; lines: number }
interface ExamInfo { slug: string; title: string; subtitle?: string; instructions?: string; duration_minutes?: number; show_score: boolean; audience: string; name_only?: boolean; certificate?: boolean }
type Answers = Record<string, number | boolean | string>;

const INPUT = 'w-full rounded-[12px] border border-stone-300 dark:border-slate-700 bg-white dark:bg-night px-3.5 py-3 text-base outline-none focus:border-brand';
const HEADING: Record<Q['kind'], string> = { choice: 'Choose the right answer', truefalse: 'True or False', written: 'Write your answer' };
const LETTERS = 'ABCDEFGH';

/** A public exam: no login needed (unless the exam is for registered students). Objective questions are marked on the server. */
const ExamPage: React.FC = () => {
    const { slug = '' } = useParams();
    const [state, setState] = useState<'loading' | 'closed' | 'login' | 'ready' | 'done'>('loading');
    const [title, setTitle] = useState('');
    const [exam, setExam] = useState<ExamInfo | null>(null);
    const [qs, setQs] = useState<Q[]>([]);
    const [who, setWho] = useState({ name: '', school: '', cls: '', contact: '' });
    const [ans, setAns] = useState<Answers>({});
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState('');
    const [result, setResult] = useState<{ show_score?: boolean; auto_score?: number; auto_total?: number; written_total?: number } | null>(null);
    const KEY = `welile_exam_${slug}`;

    useEffect(() => {
        (async () => {
            const { data, error } = await supabase.rpc('exam_get', { p_slug: slug });
            if (error || !data) { setState('closed'); return; }
            const d = data as { ok: boolean; error?: string; title?: string; exam?: ExamInfo; questions?: Q[] };
            if (!d.ok) { setTitle(d.title || ''); setState(d.error === 'login' ? 'login' : 'closed'); return; }
            setExam(d.exam!); setQs(d.questions || []); setTitle(d.exam!.title);
            document.title = `${d.exam!.title} | Welile School of AI`;
            try { const saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) { setAns(saved.ans || {}); setWho(saved.who || { name: '', school: '', cls: '', contact: '' }); } } catch { /* ignore */ }
            setState('ready');
        })();
    }, [slug, KEY]);

    useEffect(() => { if (state === 'ready') { try { localStorage.setItem(KEY, JSON.stringify({ ans, who })); } catch { /* ignore */ } } }, [ans, who, state, KEY]);

    const answered = useMemo(() => qs.filter(q => { const a = ans[q.id]; return typeof a === 'string' ? a.trim().length > 0 : a !== undefined; }).length, [qs, ans]);
    const set = (id: string, v: number | boolean | string) => setAns(a => ({ ...a, [id]: v }));

    const submit = async () => {
        setErr('');
        if (who.name.trim().length < 2) { setErr('Please write your name at the top first.'); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const left = qs.length - answered;
        if (left > 0 && !window.confirm(`You have not answered ${left} question${left === 1 ? '' : 's'}. Hand in anyway?`)) return;
        setBusy(true);
        const { data, error } = await supabase.rpc('exam_submit', { p_slug: slug, p_name: who.name, p_school: who.school, p_class: who.cls, p_contact: who.contact, p_answers: ans });
        setBusy(false);
        const d = data as { ok: boolean; error?: string; show_score?: boolean; auto_score?: number; auto_total?: number; written_total?: number } | null;
        if (error || !d || !d.ok) { setErr(d?.error || 'We could not send your exam. Check your internet and tap Hand in again. Your answers are saved.'); return; }
        try { localStorage.removeItem(KEY); } catch { /* ignore */ }
        setResult(d); setState('done'); window.scrollTo({ top: 0 });
    };

    const shell = (children: React.ReactNode) => (
        <div className={`min-h-screen ${PAPER} ${INK}`}>
            <header className="bg-panel/90 dark:bg-slate-950/90 border-b border-stone-200/70 dark:border-slate-800">
                <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between"><Link to="/"><Logo className="h-11" /></Link><ThemeButton /></div>
            </header>
            <main className="max-w-3xl mx-auto px-4 py-6 pb-32">{children}</main>
        </div>
    );

    if (state === 'loading') return shell(<div className="py-20 grid place-items-center"><Loader2 className="animate-spin" /></div>);
    if (state === 'closed') return shell(<div className={`${CARD} p-8 text-center`}><h1 className="text-2xl font-extrabold">This exam is not open</h1><p className={`mt-2 ${MUTED}`}>Ask your teacher for the right link, or try again later.</p></div>);
    if (state === 'login') return shell(
        <div className={`${CARD} p-8 text-center`}>
            <h1 className="text-2xl font-extrabold">{title || 'Exam'}</h1>
            <p className={`mt-2 ${MUTED}`}>This exam is for registered students. Please log in first.</p>
            <Link to="/login" onClick={() => setReturnTo(`/exam/${slug}`)} className={`${BTN_PRIMARY} mt-5`}>Log in</Link>
        </div>);
    if (state === 'done') return shell(
        <div className={`${CARD} p-8 text-center`}>
            <CheckCircle2 className="mx-auto text-emerald-500" size={56} />
            <h1 className="text-2xl font-extrabold mt-3">Well done, {who.name.split(' ')[0]}!</h1>
            <p className={`mt-2 ${MUTED}`}>Your exam has been handed in.</p>
            {result?.show_score && (result.auto_total || 0) > 0 && (
                <p className="mt-5 text-lg">Questions marked by the computer: <b className="text-brand text-3xl block mt-1">{result.auto_score} out of {result.auto_total}</b></p>
            )}
            {(result?.written_total || 0) > 0 && <p className={`mt-4 ${MUTED}`}>Your teacher will mark the questions you wrote ({result?.written_total} marks) and give you your final mark.</p>}
            {exam?.certificate && <p className={`mt-3 ${MUTED}`}>If you pass, your certificate will be ready from Welile School of AI after marking.</p>}
            <Link to="/" className={`${BTN_PRIMARY} mt-6`}>Back to Welile School of AI</Link>
        </div>);

    let lastKind = '';
    return shell(
        <>
            <h1 className="text-3xl font-extrabold tracking-[-0.02em] m-0">{exam!.title}</h1>
            {exam!.subtitle && <p className="m-0 mt-1 font-semibold text-brand dark:text-violet-300">{exam!.subtitle}</p>}
            {exam!.duration_minutes ? <p className={`mt-2 inline-flex items-center gap-1.5 text-sm ${MUTED}`}><Clock size={15} /> About {exam!.duration_minutes} minutes · {qs.length} questions</p> : null}
            {exam!.instructions && <p className={`mt-3 p-3.5 rounded-[14px] bg-brand-soft dark:bg-night-3 text-[15px]`}>{exam!.instructions}</p>}

            <div className={`${CARD} p-5 mt-5 grid gap-3 border border-stone-200/70 dark:border-slate-800`}>
                {exam!.name_only && <label htmlFor="exam-name" className="text-[15px] font-bold m-0">Your full name{exam!.certificate ? ', exactly as you want it on your certificate' : ''}</label>}
                <input id="exam-name" className={INPUT} placeholder={exam!.name_only ? 'Full name' : 'Your full name (required)'} autoComplete="name" value={who.name} onChange={e => setWho({ ...who, name: e.target.value })} />
                {!exam!.name_only && (
                    <div className="grid grid-cols-2 gap-3">
                        <input className={INPUT} placeholder="School" value={who.school} onChange={e => setWho({ ...who, school: e.target.value })} />
                        <input className={INPUT} placeholder="Class" value={who.cls} onChange={e => setWho({ ...who, cls: e.target.value })} />
                    </div>
                )}
                <input className={INPUT} placeholder={exam!.name_only ? 'Your phone number or email (optional)' : 'Parent or your phone number or email (optional)'} value={who.contact} onChange={e => setWho({ ...who, contact: e.target.value })} />
            </div>

            {qs.map((q, i) => {
                const head = q.kind !== lastKind ? (lastKind = q.kind, HEADING[q.kind]) : null;
                const a = ans[q.id];
                return (
                    <React.Fragment key={q.id}>
                        {head && <h2 className="mt-8 mb-0 text-lg font-extrabold bg-brand text-white px-4 py-2 rounded-[12px]">{head}</h2>}
                        <section className={`${CARD} p-5 mt-3 border border-stone-200/70 dark:border-slate-800`}>
                            <p className="m-0 text-[17px] font-bold leading-snug"><span className="text-brand dark:text-violet-300">{i + 1}.</span> {q.prompt} <span className={`text-xs font-semibold ${MUTED}`}>({q.marks} {q.marks === 1 ? 'mark' : 'marks'})</span></p>
                            {q.kind === 'choice' && (
                                <div className="mt-3 grid gap-2">
                                    {q.options.map((o, k) => (
                                        <button key={k} type="button" onClick={() => set(q.id, k)} aria-pressed={a === k}
                                            className={`press text-left rounded-[12px] border-2 px-4 py-3 text-[16px] ${a === k ? 'border-brand bg-brand-soft dark:bg-night-3 font-bold' : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-night'}`}>
                                            <b className="mr-2 text-brand dark:text-violet-300">{LETTERS[k]}.</b>{o}
                                        </button>
                                    ))}
                                </div>
                            )}
                            {q.kind === 'truefalse' && (
                                <div className="mt-3 grid grid-cols-2 gap-3">
                                    {([true, false] as const).map(v => (
                                        <button key={String(v)} type="button" onClick={() => set(q.id, v)} aria-pressed={a === v}
                                            className={`press rounded-[12px] border-2 py-3.5 text-[17px] font-extrabold ${a === v ? 'border-brand bg-brand text-white' : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-night'}`}>{v ? 'True' : 'False'}</button>
                                    ))}
                                </div>
                            )}
                            {q.kind === 'written' && <textarea className={`${INPUT} mt-3`} rows={Math.max(3, q.lines || 3)} placeholder="Write your answer here" value={typeof a === 'string' ? a : ''} onChange={e => set(q.id, e.target.value)} />}
                        </section>
                    </React.Fragment>
                );
            })}

            {err && <p className="mt-4 text-red-600 font-semibold" role="alert">{err}</p>}
            <div className="fixed bottom-0 inset-x-0 bg-panel/95 dark:bg-slate-950/95 backdrop-blur border-t border-stone-200 dark:border-slate-800">
                <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
                    <p className="m-0 flex-1 text-sm font-semibold">{answered} of {qs.length} answered</p>
                    <button onClick={submit} disabled={busy} className={BTN_PRIMARY}>{busy ? 'Sending…' : 'Hand in exam'}</button>
                </div>
            </div>
        </>
    );
};

export default ExamPage;
