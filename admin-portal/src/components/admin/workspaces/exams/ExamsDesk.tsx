import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowUp, Award, Check, Copy, Download, Loader2, Plus, Trash2 } from 'lucide-react';
import { supabaseClient } from '../../../../lib/supabaseClient';
import { BackBar, Card, Empty, ErrorBox } from '../marketing/agentUi';
import { PagedList } from '../../Pagination';
import { renderCertificateCanvas } from '../../../../lib/certificateCanvas';
import { canvasToJpeg, jpegsToPdfBlob, safeFileName, saveBlob } from '../../../../lib/pdfDownload';

type Audience = 'public' | 'registered' | 'off';
interface Exam { id: string; slug: string; title: string; subtitle: string | null; instructions: string | null; duration_minutes: number | null; audience: Audience; show_score: boolean; listed: boolean;
    pass_mark: number; certificate_title: string | null; certificate_prefix: string; name_only: boolean }
interface Question { id: string; exam_id: string; position: number; section: string | null; kind: 'choice' | 'truefalse' | 'written'; prompt: string; options: string[]; correct: number | boolean | null; marks: number; model_answer: string | null; lines: number }
interface Submission {
    id: string; exam_id: string; taker_name: string; school: string | null; class_name: string | null; contact: string | null;
    answers: Record<string, number | boolean | string>; auto_score: number; auto_total: number; written_total: number; written_score: number | null;
    written_marks: Record<string, number>; feedback: string | null; status: 'submitted' | 'marked'; submitted_at: string; certificate_id: string | null;
}

const AUDIENCES: { id: Audience; label: string; hint: string }[] = [
    { id: 'public', label: 'Everyone', hint: 'Anyone with the link, no login' },
    { id: 'registered', label: 'Students', hint: 'Only people logged in to the school' },
    { id: 'off', label: 'Closed', hint: 'Nobody can open it' },
];
const origin = () => (typeof window !== 'undefined' ? window.location.origin.replace('admin.', '') : 'https://www.welileschoolofai.org');
const examLink = (slug: string) => `${origin()}/exam/${slug}`;
const when = (iso: string) => new Date(iso).toLocaleString('en-GB', { timeZone: 'Africa/Kampala', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
const total = (s: Submission) => s.auto_score + (s.written_score ?? 0);
const outOf = (s: Submission) => s.auto_total + s.written_total;
const passMark = (e: Exam | null) => e?.pass_mark ?? 50;
/** Fully marked and at or above the pass mark (the server checks this again before it issues a certificate). */
const passed = (s: Submission, e: Exam | null) => s.status === 'marked' && outOf(s) > 0 && total(s) * 100 >= passMark(e) * outOf(s);
const percent = (s: Submission) => (outOf(s) ? Math.round((total(s) * 100) / outOf(s)) : 0);

/** Issue (or fetch) each person's certificate on the server, draw it, and save them all as one PDF. */
async function downloadCertificates(subs: Submission[], exam: Exam, onProgress?: (done: number) => void): Promise<string | null> {
    const pages: Awaited<ReturnType<typeof canvasToJpeg>>[] = [];
    for (let i = 0; i < subs.length; i++) {
        const { data, error } = await supabaseClient.rpc('exam_certificate', { p_submission: subs[i].id });
        const d = data as { ok: boolean; error?: string; id?: string; name?: string; course_title?: string; issued_at?: string } | null;
        if (error || !d?.ok) return `${subs[i].taker_name}: ${d?.error || error?.message || 'could not issue the certificate.'}`;
        const canvas = await renderCertificateCanvas({ name: d.name!, issuedAt: d.issued_at!, certId: d.id!, courseTitle: d.course_title, verifyUrl: `${origin()}/verify/${encodeURIComponent(d.id!)}` }, subs.length > 1 ? 1754 : 2526);
        pages.push(await canvasToJpeg(canvas));
        onProgress?.(i + 1);
    }
    const file = subs.length === 1 ? `Welile-Certificate-${safeFileName(subs[0].taker_name)}.pdf` : `${exam.slug}-certificates-${subs.length}.pdf`;
    saveBlob(await jpegsToPdfBlob(pages), file);
    return null;
}
const btn = 'press min-h-[48px] px-4 rounded-[16px] border-0 cursor-pointer text-[15px] font-extrabold inline-flex items-center justify-center gap-2';
const btnDark = `${btn} bg-ink text-white dark:bg-white dark:text-ink`;
const btnLight = `${btn} bg-white dark:bg-night-2 text-ink dark:text-white`;
const btnBrand = `${btn} bg-brand text-white`;
const field = 'w-full rounded-[12px] border border-stone-200 dark:border-slate-700 bg-white dark:bg-night px-3 py-2.5 text-[15px] outline-none focus:border-brand';
const lab = 'block text-[13px] font-bold text-[#6B6680] dark:text-slate-400 mb-1';

/** COO desk > Exams. The address keeps the place: ex (the exam), ev (results or edit), sb (one submission). */
const ExamsDesk: React.FC = () => {
    const [params, setParams] = useSearchParams();
    const ex = params.get('ex'); const ev = params.get('ev') || 'results'; const sb = params.get('sb');
    const go = (patch: Record<string, string | null>) => {
        const next = new URLSearchParams(params); next.set('tab', 'exams');
        Object.entries(patch).forEach(([k, v]) => { if (v === null) next.delete(k); else next.set(k, v); });
        setParams(next); window.scrollTo({ top: 0 });
    };
    if (ex && ev === 'edit') return <Editor key={ex} examId={ex} onBack={() => go({ ex: null, ev: null, sb: null })} />;
    if (ex && sb) return <Marking key={sb} examId={ex} subId={sb} onBack={() => go({ sb: null })} />;
    if (ex) return <Results key={ex} examId={ex} onBack={() => go({ ex: null, ev: null, sb: null })} onOpen={id => go({ sb: id })} onEdit={() => go({ ev: 'edit' })} />;
    return <ExamList onOpen={id => go({ ex: id, ev: 'results' })} onEdit={id => go({ ex: id, ev: 'edit' })} />;
};

const ExamList: React.FC<{ onOpen: (id: string) => void; onEdit: (id: string) => void }> = ({ onOpen, onEdit }) => {
    const [exams, setExams] = useState<Exam[]>([]);
    const [counts, setCounts] = useState<Record<string, { all: number; todo: number }>>({});
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState<string | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        const [e, s] = await Promise.all([
            supabaseClient.from('exams').select('*').order('created_at', { ascending: false }),
            supabaseClient.from('exam_submissions').select('exam_id, status'),
        ]);
        if (e.error) setError(e.error.message.includes('exams') ? 'The exams are not set up on the database yet.' : e.error.message); else setError(null);
        setExams((e.data || []) as Exam[]);
        const c: Record<string, { all: number; todo: number }> = {};
        ((s.data || []) as { exam_id: string; status: string }[]).forEach(r => { const x = c[r.exam_id] || (c[r.exam_id] = { all: 0, todo: 0 }); x.all++; if (r.status === 'submitted') x.todo++; });
        setCounts(c); setLoading(false);
    }, []);
    useEffect(() => { void load(); }, [load]);

    const setAudience = async (ex: Exam, audience: Audience) => {
        setExams(l => l.map(x => x.id === ex.id ? { ...x, audience } : x));
        const { error: e } = await supabaseClient.from('exams').update({ audience, updated_at: new Date().toISOString() }).eq('id', ex.id);
        if (e) { setError(e.message); void load(); }
    };
    const setListed = async (ex: Exam, listed: boolean) => {
        setExams(l => l.map(x => x.id === ex.id ? { ...x, listed } : x));
        const { error: e } = await supabaseClient.from('exams').update({ listed, updated_at: new Date().toISOString() }).eq('id', ex.id);
        if (e) { setError(e.message); void load(); }
    };
    const create = async () => {
        const slug = `exam-${Math.random().toString(36).slice(2, 8)}`;
        const { data, error: e } = await supabaseClient.from('exams').insert({ slug, title: 'New exam', audience: 'off' }).select('id').single();
        if (e || !data) { setError(e?.message || 'Could not create the exam.'); return; }
        onEdit((data as { id: string }).id);
    };
    const copy = async (ex: Exam) => { try { await navigator.clipboard.writeText(examLink(ex.slug)); setCopied(ex.id); setTimeout(() => setCopied(null), 1800); } catch { window.prompt('Copy this link', examLink(ex.slug)); } };

    return (
        <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
                <h2 className="m-0 flex-1 text-[22px] font-extrabold tracking-[-0.01em]">Exams</h2>
                <button type="button" onClick={create} className={btnBrand}><Plus size={18} /> New exam</button>
            </div>
            {error && <ErrorBox>{error}</ErrorBox>}
            {loading && exams.length === 0 && <Empty>Loading...</Empty>}
            {!loading && exams.length === 0 && !error && <Empty>No exams yet. Tap New exam.</Empty>}
            <PagedList items={exams} className="flex flex-col gap-3">
                {x => {
                    const c = counts[x.id] || { all: 0, todo: 0 };
                    return (
                        <Card key={x.id}>
                            <p className="m-0 text-[18px] font-extrabold leading-tight">{x.title}</p>
                            {x.subtitle && <p className="m-0 mt-0.5 text-[14px] text-[#6B6680] dark:text-slate-400">{x.subtitle}</p>}
                            <p className="m-0 mt-2 text-[14px]"><b>{c.all}</b> handed in · <b className={c.todo ? 'text-amber-700 dark:text-amber-400' : ''}>{c.todo}</b> to mark · pass mark {passMark(x)}%{x.certificate_title ? ' · certificates on' : ''}</p>
                            <p className={lab + ' mt-3'}>Who can take it</p>
                            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Who can take this exam">
                                {AUDIENCES.map(a => (
                                    <button key={a.id} type="button" role="radio" aria-checked={x.audience === a.id} onClick={() => void setAudience(x, a.id)}
                                        className={`press min-h-[48px] rounded-[14px] border-0 cursor-pointer text-[14px] font-extrabold ${x.audience === a.id ? (a.id === 'off' ? 'bg-stone-700 text-white' : 'bg-emerald-600 text-white') : 'bg-stone-100 dark:bg-slate-800 text-ink dark:text-white'}`}>{a.label}</button>
                                ))}
                            </div>
                            <p className="m-0 mt-1.5 text-[12px] text-[#6B6680] dark:text-slate-400">{AUDIENCES.find(a => a.id === x.audience)?.hint}</p>
                            <label className="mt-3 flex items-center gap-3 min-h-[44px] cursor-pointer">
                                <input type="checkbox" className="w-5 h-5" checked={x.listed} onChange={e => void setListed(x, e.target.checked)} />
                                <span className="text-[14px] font-bold">Show on the home page and student dashboard</span>
                            </label>
                            <div className="mt-3 grid grid-cols-3 gap-2">
                                <button type="button" onClick={() => onOpen(x.id)} className={btnDark}>Results</button>
                                <button type="button" onClick={() => onEdit(x.id)} className={btnLight}>Edit</button>
                                <button type="button" onClick={() => void copy(x)} className={btnLight}>{copied === x.id ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Link</>}</button>
                            </div>
                        </Card>
                    );
                }}
            </PagedList>
        </div>
    );
};

const Results: React.FC<{ examId: string; onBack: () => void; onOpen: (id: string) => void; onEdit: () => void }> = ({ examId, onBack, onOpen, onEdit }) => {
    const [exam, setExam] = useState<Exam | null>(null);
    const [subs, setSubs] = useState<Submission[]>([]);
    const [filter, setFilter] = useState<'all' | 'todo' | 'marked'>('all');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        (async () => {
            const [e, s] = await Promise.all([
                supabaseClient.from('exams').select('*').eq('id', examId).single(),
                supabaseClient.from('exam_submissions').select('*').eq('exam_id', examId).order('submitted_at', { ascending: false }),
            ]);
            if (e.error) setError(e.error.message); setExam(e.data as Exam | null); setSubs((s.data || []) as Submission[]); setLoading(false);
        })();
    }, [examId]);
    const [certBusy, setCertBusy] = useState<string | null>(null);
    const todo = subs.filter(s => s.status === 'submitted').length;
    const passers = useMemo(() => subs.filter(s => passed(s, exam)), [subs, exam]);
    const allCerts = async () => {
        if (!exam || passers.length === 0) return;
        setError(null); setCertBusy(`0 of ${passers.length}`);
        const err = await downloadCertificates(passers, exam, n => setCertBusy(`${n} of ${passers.length}`));
        setCertBusy(null); if (err) setError(err);
    };
    const shown = useMemo(() => subs.filter(s => filter === 'all' || (filter === 'todo' ? s.status === 'submitted' : s.status === 'marked')), [subs, filter]);
    const csv = () => {
        const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
        const rows = [['Name', 'School', 'Class', 'Contact', 'Handed in', 'Objective', 'Written', 'Total', 'Out of', 'Percent', 'Status', 'Result', 'Certificate'].map(esc).join(',')]
            .concat(subs.map(s => [s.taker_name, s.school, s.class_name, s.contact, when(s.submitted_at), s.auto_score, s.written_score ?? '', s.written_score === null && s.written_total > 0 ? '' : total(s), outOf(s), s.status === 'marked' ? `${percent(s)}%` : '', s.status === 'marked' ? 'Marked' : 'To mark', s.status === 'marked' ? (passed(s, exam) ? 'Passed' : 'Not passed') : '', s.certificate_id || ''].map(esc).join(',')));
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' })); a.download = `${exam?.slug || 'exam'}-results.csv`; a.click();
    };
    return (
        <div className="flex flex-col gap-3">
            <BackBar title={exam?.title || 'Exam'} onBack={onBack} />
            {error && <ErrorBox>{error}</ErrorBox>}
            <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={onEdit} className={btnLight}>Edit exam</button>
                <button type="button" onClick={csv} disabled={subs.length === 0} className={`${btnLight} disabled:opacity-40`}><Download size={16} /> Download list</button>
            </div>
            {exam?.certificate_title && (
                <button type="button" onClick={() => void allCerts()} disabled={passers.length === 0 || !!certBusy} className={`${btnBrand} disabled:opacity-50`}>
                    {certBusy ? <><Loader2 size={16} className="animate-spin" /> Making certificates {certBusy}…</> : <><Award size={18} /> Certificates for everyone who passed ({passers.length})</>}
                </button>
            )}
            {exam && <p className="m-0 text-[13px] text-[#6B6680] dark:text-slate-400">Pass mark {passMark(exam)}%. {todo > 0 ? `Mark the ${todo} waiting to see if they passed.` : ''}</p>}
            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Filter">
                {([['all', 'All', subs.length], ['todo', 'To mark', todo], ['marked', 'Marked', subs.length - todo]] as const).map(([id, l, n]) => (
                    <button key={id} type="button" role="tab" aria-selected={filter === id} onClick={() => setFilter(id)}
                        className={`press rounded-[16px] py-2 border-0 cursor-pointer text-center ${filter === id ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 text-ink dark:text-white'}`}>
                        <span className="block text-[22px] leading-none font-extrabold tabular-nums">{n}</span><span className="block mt-0.5 text-[12px] font-bold">{l}</span>
                    </button>
                ))}
            </div>
            {loading && <Empty>Loading...</Empty>}
            {!loading && shown.length === 0 && <Empty>Nobody in this list yet.</Empty>}
            <PagedList items={shown} resetKey={filter} className="flex flex-col gap-2.5">
                {s => (
                    <button key={s.id} type="button" onClick={() => onOpen(s.id)} className="press text-left rounded-[20px] bg-white dark:bg-night-2 p-3.5 border-0 cursor-pointer text-ink dark:text-white flex items-center gap-3">
                        <div className="min-w-0 flex-1">
                            <p className="m-0 text-[17px] font-extrabold truncate">{s.taker_name}</p>
                            <p className="m-0 mt-0.5 text-[13px] text-[#6B6680] dark:text-slate-400 truncate">{[s.school, s.class_name].filter(Boolean).join(' · ') || 'No school given'} · {when(s.submitted_at)}</p>
                        </div>
                        <div className="shrink-0 text-right">
                            {s.status === 'marked'
                                ? <><p className="m-0 text-[22px] leading-none font-extrabold tabular-nums">{total(s)}<span className="text-[13px] font-bold text-[#6B6680] dark:text-slate-400">/{outOf(s)}</span></p>
                                    <p className={`m-0 mt-1 text-[11px] font-bold ${passed(s, exam) ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{percent(s)}% · {passed(s, exam) ? 'PASSED' : 'NOT PASSED'}</p></>
                                : <><p className="m-0 text-[15px] leading-none font-extrabold tabular-nums">{s.auto_score}/{s.auto_total}</p><p className="m-0 mt-1 text-[11px] font-bold text-amber-700 dark:text-amber-400">NEEDS MARKING</p></>}
                        </div>
                    </button>
                )}
            </PagedList>
        </div>
    );
};

const Marking: React.FC<{ examId: string; subId: string; onBack: () => void }> = ({ examId, subId, onBack }) => {
    const [sub, setSub] = useState<Submission | null>(null);
    const [exam, setExam] = useState<Exam | null>(null);
    const [name, setName] = useState('');
    const [certBusy, setCertBusy] = useState(false);
    const [qs, setQs] = useState<Question[]>([]);
    const [marks, setMarks] = useState<Record<string, number>>({});
    const [feedback, setFeedback] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    useEffect(() => {
        (async () => {
            const [s, q, e] = await Promise.all([
                supabaseClient.from('exam_submissions').select('*').eq('id', subId).single(),
                supabaseClient.from('exam_questions').select('*').eq('exam_id', examId).order('position'),
                supabaseClient.from('exams').select('*').eq('id', examId).single(),
            ]);
            if (s.error) { setError(s.error.message); return; }
            const row = s.data as Submission; setSub(row); setExam(e.data as Exam | null); setName(row.taker_name); setQs((q.data || []) as Question[]); setMarks(row.written_marks || {}); setFeedback(row.feedback || '');
        })();
    }, [examId, subId]);
    const written = qs.filter(q => q.kind === 'written');
    const writtenScore = written.reduce((t, q) => t + Math.min(q.marks, Math.max(0, marks[q.id] ?? 0)), 0);
    const save = async () => {
        if (!sub) return;
        if (name.trim().length < 2) { setError('Write the person\'s name.'); return; }
        setSaving(true); setError(null);
        const clean: Record<string, number> = {}; written.forEach(q => { clean[q.id] = Math.min(q.marks, Math.max(0, marks[q.id] ?? 0)); });
        const { data: u } = await supabaseClient.auth.getUser();
        const { error: e } = await supabaseClient.from('exam_submissions').update({ taker_name: name.trim(), written_marks: clean, written_score: writtenScore, feedback: feedback.trim() || null, status: 'marked', marked_at: new Date().toISOString(), marked_by: u.user?.id || null }).eq('id', sub.id);
        setSaving(false);
        if (e) { setError(e.message); return; }
        const next: Submission = { ...sub, taker_name: name.trim(), written_marks: clean, written_score: writtenScore, status: 'marked' };
        setSub(next); setSaved(true);
        // stay on the page when there is a certificate to download; otherwise go back to the list
        if (!(exam?.certificate_title && passed(next, exam))) setTimeout(onBack, 700);
    };
    const cert = async () => {
        if (!sub || !exam) return;
        setCertBusy(true); setError(null);
        const err = await downloadCertificates([sub], exam);
        setCertBusy(false); if (err) setError(err);
    };
    const canCert = !!sub && !!exam?.certificate_title && passed(sub, exam) && (sub.taker_name === name.trim());
    if (!sub) return <div className="flex flex-col gap-3"><BackBar title="Exam" onBack={onBack} />{error ? <ErrorBox>{error}</ErrorBox> : <Empty>Loading...</Empty>}</div>;
    return (
        <div className="flex flex-col gap-3 pb-24">
            <BackBar title={sub.taker_name} onBack={onBack} />
            <p className="m-0 -mt-1 text-[14px] text-[#6B6680] dark:text-slate-400">{[sub.school, sub.class_name, sub.contact].filter(Boolean).join(' · ') || 'No details given'} · handed in {when(sub.submitted_at)}</p>
            {error && <ErrorBox>{error}</ErrorBox>}
            <Card>
                <div className="flex items-end gap-2 text-center">
                    <div className="flex-1"><span className="block text-[26px] leading-none font-extrabold tabular-nums">{sub.auto_score}/{sub.auto_total}</span><span className="block mt-1 text-[12px] font-semibold text-[#6B6680] dark:text-slate-400">Marked by the computer</span></div>
                    <div className="flex-1"><span className="block text-[26px] leading-none font-extrabold tabular-nums">{writtenScore}/{sub.written_total}</span><span className="block mt-1 text-[12px] font-semibold text-[#6B6680] dark:text-slate-400">Your marks for writing</span></div>
                    <div className="flex-1"><span className="block text-[26px] leading-none font-extrabold tabular-nums text-brand dark:text-violet-300">{sub.auto_score + writtenScore}/{sub.auto_total + sub.written_total}</span><span className="block mt-1 text-[12px] font-semibold text-[#6B6680] dark:text-slate-400">Total</span></div>
                </div>
                {sub.status === 'marked' && <p className={`m-0 mt-3 text-center text-[15px] font-extrabold ${passed(sub, exam) ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{percent(sub)}% · {passed(sub, exam) ? 'Passed' : `Not passed (pass mark ${passMark(exam)}%)`}</p>}
                {exam?.certificate_title && (
                    <div className="mt-3">
                        <label className={lab} htmlFor="nm">Name on the certificate (fix the spelling if needed, then Save marks)</label>
                        <input id="nm" className={field} value={name} onChange={e => { setName(e.target.value); setSaved(false); }} />
                        {canCert && <button type="button" onClick={() => void cert()} disabled={certBusy} className={`${btnBrand} w-full mt-3 disabled:opacity-60`}>{certBusy ? <><Loader2 size={16} className="animate-spin" /> Making the certificate…</> : <><Award size={18} /> Download certificate</>}</button>}
                        {sub.certificate_id && <p className="m-0 mt-2 text-[12px] text-[#6B6680] dark:text-slate-400">Certificate number {sub.certificate_id}</p>}
                    </div>
                )}
            </Card>
            {qs.map((q, i) => {
                const a = sub.answers[q.id];
                if (q.kind === 'written') {
                    const m = marks[q.id] ?? 0;
                    return (
                        <Card key={q.id}>
                            <p className="m-0 text-[16px] font-bold"><span className="text-brand dark:text-violet-300">{i + 1}.</span> {q.prompt} <span className="text-[12px] text-[#6B6680] dark:text-slate-400">({q.marks} marks, you mark this)</span></p>
                            <p className="m-0 mt-2 p-3 rounded-[12px] bg-stone-50 dark:bg-night text-[15px] whitespace-pre-wrap">{typeof a === 'string' && a.trim() ? a : <i className="text-[#6B6680]">No answer written</i>}</p>
                            {q.model_answer && <p className="m-0 mt-2 p-3 rounded-[12px] bg-emerald-50 dark:bg-emerald-950/40 text-[13px]"><b>How to mark:</b> {q.model_answer}</p>}
                            <div className="mt-3 flex items-center gap-2">
                                <span className="text-[14px] font-bold">Marks:</span>
                                {Array.from({ length: q.marks + 1 }, (_, k) => k).map(k => (
                                    <button key={k} type="button" onClick={() => setMarks({ ...marks, [q.id]: k })} aria-pressed={m === k}
                                        className={`press w-11 h-11 rounded-full border-0 cursor-pointer text-[16px] font-extrabold ${m === k ? 'bg-brand text-white' : 'bg-stone-100 dark:bg-slate-800 text-ink dark:text-white'}`}>{k}</button>
                                ))}
                            </div>
                        </Card>
                    );
                }
                const right = a !== undefined && a === q.correct;
                const shownAnswer = (v: unknown) => q.kind === 'truefalse' ? (v === true ? 'True' : v === false ? 'False' : 'No answer') : (typeof v === 'number' ? `${'ABCDEFGH'[v]}. ${q.options[v] ?? ''}` : 'No answer');
                return (
                    <Card key={q.id}>
                        <p className="m-0 text-[15px] font-bold"><span className="text-brand dark:text-violet-300">{i + 1}.</span> {q.prompt}</p>
                        <p className={`m-0 mt-1.5 text-[14px] font-bold ${right ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{right ? '✓' : '✗'} {shownAnswer(a)}</p>
                        {!right && <p className="m-0 text-[13px] text-[#6B6680] dark:text-slate-400">Right answer: {shownAnswer(q.correct)}</p>}
                    </Card>
                );
            })}
            <Card>
                <label className={lab} htmlFor="fb">Comment for the child (optional)</label>
                <textarea id="fb" rows={3} className={field} value={feedback} onChange={e => setFeedback(e.target.value)} />
            </Card>
            <div className="fixed bottom-0 inset-x-0 z-30 bg-panel/95 dark:bg-slate-950/95 backdrop-blur border-t border-stone-200 dark:border-slate-800 px-4 py-3 flex gap-3 md:left-[var(--side-w,0px)]">
                <button type="button" onClick={onBack} className={`${btnLight} flex-1`}>Back</button>
                <button type="button" onClick={() => void save()} disabled={saving || saved} className={`${btnBrand} flex-[2] disabled:opacity-60`}>{saved ? 'Saved' : saving ? 'Saving…' : 'Save marks'}</button>
            </div>
        </div>
    );
};

const blankQ = (examId: string, kind: Question['kind'], position: number): Question => ({
    id: crypto.randomUUID(), exam_id: examId, position, section: null, kind, prompt: '',
    options: kind === 'choice' ? ['', '', '', ''] : [], correct: kind === 'choice' ? 0 : kind === 'truefalse' ? true : null, marks: kind === 'written' ? 2 : 1, model_answer: null, lines: 3,
});

const Editor: React.FC<{ examId: string; onBack: () => void }> = ({ examId, onBack }) => {
    const [exam, setExam] = useState<Exam | null>(null);
    const [qs, setQs] = useState<Question[]>([]);
    const [orig, setOrig] = useState<string[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [subCount, setSubCount] = useState(0);
    useEffect(() => {
        (async () => {
            const [e, q, c] = await Promise.all([
                supabaseClient.from('exams').select('*').eq('id', examId).single(),
                supabaseClient.from('exam_questions').select('*').eq('exam_id', examId).order('position'),
                supabaseClient.from('exam_submissions').select('id', { count: 'exact', head: true }).eq('exam_id', examId),
            ]);
            if (e.error) { setError(e.error.message); return; }
            setExam(e.data as Exam); const list = (q.data || []) as Question[]; setQs(list); setOrig(list.map(x => x.id)); setSubCount(c.count || 0);
        })();
    }, [examId]);
    const upd = (id: string, patch: Partial<Question>) => { setSaved(false); setQs(l => l.map(x => x.id === id ? { ...x, ...patch } : x)); };
    const move = (i: number, d: number) => setQs(l => { const n = [...l]; const j = i + d; if (j < 0 || j >= n.length) return l; [n[i], n[j]] = [n[j], n[i]]; return n; });
    const totalMarks = qs.reduce((t, q) => t + q.marks, 0);

    const save = async () => {
        if (!exam) return; setError(null);
        if (!/^[a-z0-9-]{3,60}$/.test(exam.slug)) { setError('The link name can only use small letters, numbers and dashes (at least 3).'); return; }
        if (!exam.title.trim()) { setError('The exam needs a title.'); return; }
        for (let i = 0; i < qs.length; i++) {
            const q = qs[i];
            if (!q.prompt.trim()) { setError(`Question ${i + 1} has no words yet.`); return; }
            if (q.kind === 'choice' && (q.options.filter(o => o.trim()).length < 2 || !q.options[Number(q.correct)]?.trim())) { setError(`Question ${i + 1} needs at least two answers, and the right one must be filled in.`); return; }
        }
        setSaving(true);
        const { error: e1 } = await supabaseClient.from('exams').update({ slug: exam.slug, title: exam.title.trim(), subtitle: exam.subtitle?.trim() || null, instructions: exam.instructions?.trim() || null, duration_minutes: exam.duration_minutes || null, audience: exam.audience, show_score: exam.show_score, listed: exam.listed, pass_mark: exam.pass_mark, certificate_title: exam.certificate_title?.trim() || null, name_only: exam.name_only, updated_at: new Date().toISOString() }).eq('id', exam.id);
        if (e1) { setSaving(false); setError(e1.message.includes('duplicate') ? 'Another exam already uses that link name.' : e1.message); return; }
        const gone = orig.filter(id => !qs.some(q => q.id === id));
        if (gone.length) { const { error: e2 } = await supabaseClient.from('exam_questions').delete().in('id', gone); if (e2) { setSaving(false); setError(e2.message); return; } }
        const rows = qs.map((q, i) => ({ id: q.id, exam_id: exam.id, position: i + 1, section: q.section, kind: q.kind, prompt: q.prompt.trim(), options: q.kind === 'choice' ? q.options.map(o => o.trim()) : [], correct: q.kind === 'written' ? null : q.correct, marks: q.marks, model_answer: q.kind === 'written' ? (q.model_answer?.trim() || null) : null, lines: q.lines }));
        if (rows.length) { const { error: e3 } = await supabaseClient.from('exam_questions').upsert(rows); if (e3) { setSaving(false); setError(e3.message); return; } }
        setOrig(qs.map(q => q.id)); setSaving(false); setSaved(true);
    };
    const remove = async () => {
        if (!exam || !window.confirm(`Delete "${exam.title}" and ALL ${subCount} handed-in answers? This cannot be undone.`)) return;
        const { error: e } = await supabaseClient.from('exams').delete().eq('id', exam.id);
        if (e) setError(e.message); else onBack();
    };
    if (!exam) return <div className="flex flex-col gap-3"><BackBar title="Edit exam" onBack={onBack} />{error ? <ErrorBox>{error}</ErrorBox> : <Empty>Loading...</Empty>}</div>;
    const setE = (p: Partial<Exam>) => { setSaved(false); setExam({ ...exam, ...p }); };

    return (
        <div className="flex flex-col gap-3 pb-24">
            <BackBar title="Edit exam" onBack={onBack} />
            {error && <ErrorBox>{error}</ErrorBox>}
            {subCount > 0 && <p className="m-0 p-3 rounded-[14px] bg-amber-50 dark:bg-amber-950/40 text-[13px]"><b>{subCount} people</b> have already handed this exam in. Their marks stay as they were; only new answers use your changes. Do not change the right answers of questions people have already answered.</p>}
            <Card>
                <div className="grid gap-3">
                    <div><label className={lab} htmlFor="t">Title</label><input id="t" className={field} value={exam.title} onChange={e => setE({ title: e.target.value })} /></div>
                    <div><label className={lab} htmlFor="s">Under the title (optional)</label><input id="s" className={field} value={exam.subtitle || ''} onChange={e => setE({ subtitle: e.target.value })} /></div>
                    <div><label className={lab} htmlFor="i">Instructions for the child</label><textarea id="i" rows={3} className={field} value={exam.instructions || ''} onChange={e => setE({ instructions: e.target.value })} /></div>
                    <div className="grid grid-cols-2 gap-3">
                        <div><label className={lab} htmlFor="d">Minutes (shown only)</label><input id="d" type="number" min={0} className={field} value={exam.duration_minutes ?? ''} onChange={e => setE({ duration_minutes: e.target.value ? Number(e.target.value) : null })} /></div>
                        <div><label className={lab} htmlFor="sl">Link name</label><input id="sl" className={field} value={exam.slug} onChange={e => setE({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })} /></div>
                    </div>
                    <p className="m-0 text-[12px] text-[#6B6680] dark:text-slate-400 break-all">Link: {examLink(exam.slug)}</p>
                    <div>
                        <p className={lab}>Who can take it</p>
                        <div className="grid grid-cols-3 gap-2">{AUDIENCES.map(a => <button key={a.id} type="button" onClick={() => setE({ audience: a.id })} aria-pressed={exam.audience === a.id} className={`press min-h-[44px] rounded-[14px] border-0 cursor-pointer text-[14px] font-extrabold ${exam.audience === a.id ? (a.id === 'off' ? 'bg-stone-700 text-white' : 'bg-emerald-600 text-white') : 'bg-stone-100 dark:bg-slate-800 text-ink dark:text-white'}`}>{a.label}</button>)}</div>
                    </div>
                    <label className="flex items-center gap-2 text-[14px] font-semibold"><input type="checkbox" checked={exam.listed} onChange={e => setE({ listed: e.target.checked })} /> Show on the home page and student dashboard</label>
                    <label className="flex items-center gap-2 text-[14px] font-semibold"><input type="checkbox" checked={exam.show_score} onChange={e => setE({ show_score: e.target.checked })} /> Show the child their computer-marked score when they hand in</label>
                    <label className="flex items-center gap-2 text-[14px] font-semibold"><input type="checkbox" checked={exam.name_only} onChange={e => setE({ name_only: e.target.checked })} /> Ask only for their name (no school or class)</label>
                    <div className="grid grid-cols-2 gap-3">
                        <div><label className={lab} htmlFor="pm">Pass mark (%)</label><input id="pm" type="number" min={0} max={100} className={field} value={exam.pass_mark} onChange={e => setE({ pass_mark: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })} /></div>
                        <div><label className={lab} htmlFor="ct">Course on the certificate</label><input id="ct" className={field} placeholder="Empty = no certificate" value={exam.certificate_title || ''} onChange={e => setE({ certificate_title: e.target.value })} /></div>
                    </div>
                </div>
            </Card>

            <p className="m-0 text-[15px] font-extrabold">{qs.length} questions · {totalMarks} marks</p>
            {qs.map((q, i) => (
                <Card key={q.id}>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-[13px] font-extrabold px-2.5 py-1 rounded-full bg-brand-soft text-brand dark:bg-night-3 dark:text-violet-300">{i + 1}. {q.kind === 'choice' ? 'Multiple choice' : q.kind === 'truefalse' ? 'True or False' : 'Written'}</span>
                        <span className="flex-1" />
                        <button type="button" aria-label="Move up" onClick={() => move(i, -1)} disabled={i === 0} className="w-10 h-10 rounded-full border-0 cursor-pointer bg-stone-100 dark:bg-slate-800 disabled:opacity-30 inline-flex items-center justify-center"><ArrowUp size={18} /></button>
                        <button type="button" aria-label="Move down" onClick={() => move(i, 1)} disabled={i === qs.length - 1} className="w-10 h-10 rounded-full border-0 cursor-pointer bg-stone-100 dark:bg-slate-800 disabled:opacity-30 inline-flex items-center justify-center"><ArrowDown size={18} /></button>
                        <button type="button" aria-label="Delete question" onClick={() => { setSaved(false); setQs(l => l.filter(x => x.id !== q.id)); }} className="w-10 h-10 rounded-full border-0 cursor-pointer bg-red-50 dark:bg-red-950/40 text-red-600 inline-flex items-center justify-center"><Trash2 size={18} /></button>
                    </div>
                    <textarea rows={2} className={field} placeholder="The question" value={q.prompt} onChange={e => upd(q.id, { prompt: e.target.value })} />
                    {q.kind === 'choice' && (
                        <div className="mt-2 grid gap-2">
                            <p className="m-0 text-[12px] text-[#6B6680] dark:text-slate-400">Tap the circle next to the right answer.</p>
                            {q.options.map((o, k) => (
                                <div key={k} className="flex items-center gap-2">
                                    <button type="button" aria-label={`Option ${'ABCD'[k]} is the right answer`} aria-pressed={q.correct === k} onClick={() => upd(q.id, { correct: k })} className={`shrink-0 w-9 h-9 rounded-full border-2 cursor-pointer inline-flex items-center justify-center ${q.correct === k ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white dark:bg-night border-stone-300 dark:border-slate-600'}`}>{q.correct === k ? <Check size={18} /> : <span className="text-[12px] font-bold">{'ABCD'[k]}</span>}</button>
                                    <input className={field} placeholder={`Answer ${'ABCD'[k]}`} value={o} onChange={e => upd(q.id, { options: q.options.map((x, n) => n === k ? e.target.value : x) })} />
                                </div>
                            ))}
                        </div>
                    )}
                    {q.kind === 'truefalse' && (
                        <div className="mt-2"><p className="m-0 mb-1.5 text-[12px] text-[#6B6680] dark:text-slate-400">The statement is...</p>
                            <div className="grid grid-cols-2 gap-2">{([true, false] as const).map(v => <button key={String(v)} type="button" onClick={() => upd(q.id, { correct: v })} aria-pressed={q.correct === v} className={`press min-h-[44px] rounded-[14px] border-0 cursor-pointer text-[15px] font-extrabold ${q.correct === v ? 'bg-emerald-600 text-white' : 'bg-stone-100 dark:bg-slate-800 text-ink dark:text-white'}`}>{v ? 'True' : 'False'}</button>)}</div></div>
                    )}
                    {q.kind === 'written' && (
                        <div className="mt-2"><label className={lab}>How to mark it (only you see this)</label><textarea rows={3} className={field} value={q.model_answer || ''} onChange={e => upd(q.id, { model_answer: e.target.value })} /></div>
                    )}
                    <div className="mt-2 flex items-center gap-2"><label className="text-[13px] font-bold" htmlFor={`m${q.id}`}>Marks</label><input id={`m${q.id}`} type="number" min={0} max={100} className={`${field} !w-20`} value={q.marks} onChange={e => upd(q.id, { marks: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })} /></div>
                </Card>
            ))}
            <div className="grid grid-cols-3 gap-2">
                <button type="button" onClick={() => { setSaved(false); setQs(l => [...l, blankQ(exam.id, 'choice', l.length + 1)]); }} className={btnLight}><Plus size={16} /> Choice</button>
                <button type="button" onClick={() => { setSaved(false); setQs(l => [...l, blankQ(exam.id, 'truefalse', l.length + 1)]); }} className={btnLight}><Plus size={16} /> True/False</button>
                <button type="button" onClick={() => { setSaved(false); setQs(l => [...l, blankQ(exam.id, 'written', l.length + 1)]); }} className={btnLight}><Plus size={16} /> Written</button>
            </div>
            <button type="button" onClick={() => void remove()} className="mt-2 text-[14px] font-bold text-red-600 bg-transparent border-0 cursor-pointer self-start">Delete this exam</button>

            <div className="fixed bottom-0 inset-x-0 z-30 bg-panel/95 dark:bg-slate-950/95 backdrop-blur border-t border-stone-200 dark:border-slate-800 px-4 py-3 flex gap-3 md:left-[var(--side-w,0px)]">
                <button type="button" onClick={onBack} className={`${btnLight} flex-1`}>Back</button>
                <button type="button" onClick={() => void save()} disabled={saving} className={`${btnBrand} flex-[2] disabled:opacity-60`}>{saving ? <><Loader2 size={16} className="animate-spin" /> Saving…</> : saved ? 'Saved ✓' : 'Save exam'}</button>
            </div>
        </div>
    );
};

export default ExamsDesk;
