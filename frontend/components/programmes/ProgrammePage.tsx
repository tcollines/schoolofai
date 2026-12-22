import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Award, CalendarDays, CheckCircle2, ExternalLink, Mail, MessageCircle, Phone, PlayCircle, Sparkles, Video } from 'lucide-react';
import { supabase } from '../../src/lib/supabaseClient';
import { loadLiveSessions, LiveSession } from '../../src/lib/learnApi';
import { fullPhone, phoneHelp } from '../../src/lib/ugPhone';
import PhoneField from '../PhoneField';
import { emailProblem } from '../../src/lib/emailCheck';
import { Programme, enrolInProgramme, loadProgramme, myProgrammeSlugs, programmeDates, programmePhase, registerForProgramme } from '../../src/lib/programmes';
import { PAPER, INK, MUTED, CARD, BTN_PRIMARY, ThemeButton, Logo, formatEAT } from '../learn/learnUi';

const INPUT = 'w-full rounded-[12px] border border-stone-300 dark:border-slate-700 bg-white dark:bg-night px-3.5 py-3 text-base outline-none focus:border-brand';

const ProgrammePage: React.FC = () => {
    const { slug = '' } = useParams();
    const navigate = useNavigate();
    const [p, setP] = useState<Programme | null | undefined>(undefined);
    const [sessions, setSessions] = useState<LiveSession[]>([]);
    const [signedIn, setSignedIn] = useState(false);
    const [enrolled, setEnrolled] = useState(false);
    const [f, setF] = useState({ name: '', email: '', phone: '', location: '', organisation: '' });
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        loadProgramme(slug).then(x => { setP(x); if (x) document.title = `${x.short_title} | Free programme | Welile School of AI`; });
        loadLiveSessions(slug).then(setSessions);
        supabase.auth.getSession().then(({ data }) => setSignedIn(!!data.session)).catch(() => undefined);
        myProgrammeSlugs().then(s => setEnrolled(s.includes(slug)));
    }, [slug]);

    if (p === undefined) return <div className={`min-h-screen ${PAPER}`} />;
    if (p === null) return (
        <div className={`min-h-screen ${PAPER} ${INK} grid place-items-center p-6 text-center`}>
            <div><p className="text-xl font-bold">We could not find that programme.</p><Link to="/" className="text-brand underline mt-3 inline-block">Back to home</Link></div>
        </div>
    );

    const phase = programmePhase(p);
    const upcoming = sessions.filter(s => new Date(s.ends_at).getTime() > Date.now());
    const recorded = sessions.filter(s => s.recording_url).reverse();
    const registered = done || enrolled;
    const phoneHref = (n: string) => `tel:${n.replace(/\D/g, '').replace(/^0/, '+256')}`;

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErr('');
        const bad = emailProblem(f.email);
        if (bad) { setErr(bad); return; }
        const phone = fullPhone(f.phone);
        if (!phone) { setErr(phoneHelp(f.phone)); return; }
        setBusy(true);
        const r = await registerForProgramme(p.slug, { ...f, phone });
        setBusy(false);
        if (r.ok) setDone(true); else setErr(r.error || 'Something went wrong. Please try again.');
    };
    const oneTap = async () => {
        if (!signedIn) { navigate(`/login?next=/programmes/${p.slug}`); return; }
        setBusy(true);
        const r = await enrolInProgramme(p.slug);
        setBusy(false);
        if (r.ok) setEnrolled(true); else setErr(r.error || 'Something went wrong.');
    };
    const goForm = () => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });

    const Registered = (
        <div className="text-center py-4">
            <CheckCircle2 className="mx-auto text-emerald-500" size={44} />
            <h3 className="text-xl font-extrabold mt-3">You are registered</h3>
            <p className={`mt-2 ${MUTED}`}>
                {phase === 'ended' ? 'Watch the recorded sessions below.' : 'We will contact you on WhatsApp with the schedule and the joining link before it starts.'}
                {p.replays && ' You can also watch every session again from the recordings, even after the week is over.'}
            </p>
            {p.whatsapp_url && <a href={p.whatsapp_url} target="_blank" rel="noreferrer" className={`${BTN_PRIMARY} mt-4 inline-flex items-center gap-2`}><MessageCircle size={18} /> Join the WhatsApp group</a>}
        </div>
    );

    return (
        <div className={`min-h-screen ${PAPER} ${INK} pb-24 lg:pb-0`}>
            <header className="sticky top-0 z-40 bg-panel/90 dark:bg-slate-950/90 backdrop-blur border-b border-stone-200/70 dark:border-slate-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    <Link to="/"><Logo className="h-11" /></Link>
                    <div className="flex items-center gap-2">
                        <ThemeButton />
                        <Link to={signedIn ? '/dashboard' : '/login'} className="text-sm font-medium px-3 py-2 rounded-[12px] hover:bg-stone-100 dark:hover:bg-slate-800">{signedIn ? 'My learning' : 'Log in'}</Link>
                        {!registered && p.registration_open && <button onClick={goForm} className="hidden sm:inline-flex text-sm font-semibold px-4 py-2 rounded-[12px] bg-brand hover:bg-brand-mid text-white">Register free</button>}
                    </div>
                </div>
            </header>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-10 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                <div>
                    <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-brand dark:text-violet-300 bg-brand-soft dark:bg-night-3 px-3 py-1.5 rounded-full">
                        <Sparkles size={14} /> Free programme{phase === 'running' ? ' · happening now' : phase === 'ended' ? ' · recordings available' : ''}
                    </p>
                    <h1 className="text-4xl sm:text-5xl leading-[1.08] font-extrabold tracking-[-0.02em] mt-5">{p.short_title}</h1>
                    <p className="text-xl font-semibold mt-3">{p.tagline}</p>
                    <p className={`mt-4 text-lg leading-relaxed ${MUTED}`}>{p.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                        {p.starts_on && <span className="inline-flex items-center gap-2"><CalendarDays size={16} className="text-brand" /> {programmeDates(p)}</span>}
                        <span className="inline-flex items-center gap-2"><Video size={16} className="text-brand" /> 100% online</span>
                        <span className="inline-flex items-center gap-2"><Award size={16} className="text-brand" /> Certificate</span>
                    </div>
                    {p.partners.length > 0 && <p className={`mt-4 text-sm ${MUTED}`}>By {p.partners.join(' · ')}</p>}
                    <div className="mt-6 flex flex-wrap gap-3">
                        {registered ? <a href="#sessions" className={BTN_PRIMARY}>See sessions</a>
                            : p.registration_open ? <button onClick={goForm} className={BTN_PRIMARY}>Register free</button> : null}
                        {signedIn && !registered && p.registration_open && <button onClick={oneTap} disabled={busy} className="px-5 py-3 rounded-[14px] border border-brand text-brand font-semibold">{busy ? 'Enrolling…' : 'Enrol with my account'}</button>}
                    </div>
                </div>
                <div className={p.poster_url ? 'relative mx-auto w-full max-w-[460px]' : `${CARD} p-3 shadow-sm border border-stone-200/70 dark:border-slate-800`}>
                    {p.poster_url
                        ? (<>
                            <span aria-hidden="true" className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-[#0A1A5C]/30 to-[#0F6B4C]/30 blur-2xl pointer-events-none" />
                            <img src={p.poster_url} alt={`${p.short_title} poster`} className="relative w-full rounded-[24px] shadow-[0_20px_50px_rgba(10,26,92,0.35)]" />
                        </>)
                        : (
                            <div className="rounded-[16px] bg-gradient-to-br from-brand to-violet-500 text-white p-8 min-h-[320px] flex flex-col justify-between">
                                <p className="text-xs font-bold tracking-widest uppercase opacity-80">{p.organiser}</p>
                                <div>
                                    <p className="text-5xl font-extrabold leading-tight">{p.short_title}</p>
                                    <p className="mt-3 text-lg opacity-90">{p.tagline}</p>
                                </div>
                                <p className="text-sm font-semibold">{programmeDates(p)} · {p.hashtags}</p>
                            </div>
                        )}
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold">What you will learn</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
                    {p.outcomes.map((o, i) => (
                        <div key={o.title} className={`${CARD} p-5 border border-stone-200/70 dark:border-slate-800`}>
                            <span className="w-9 h-9 rounded-full bg-brand text-white grid place-items-center font-bold">{i + 1}</span>
                            <h3 className="font-bold text-lg mt-3">{o.title}</h3>
                            <p className={`text-sm mt-1.5 leading-relaxed ${MUTED}`}>{o.text}</p>
                        </div>
                    ))}
                </div>
                {p.perks.length > 0 && (
                    <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                        {p.perks.map(x => <li key={x} className="flex items-center gap-2 font-medium"><CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> {x}</li>)}
                    </ul>
                )}
            </section>

            <section id="sessions" className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-2 gap-8 scroll-mt-20">
                <div>
                    <h2 className="text-2xl font-extrabold">Sessions</h2>
                    {upcoming.length === 0
                        ? <p className={`mt-3 ${MUTED}`}>The session times will appear here. Register and we will also send them to you on WhatsApp.</p>
                        : <ul className="mt-4 grid gap-3">{upcoming.map(s => (
                            <li key={s.id} className={`${CARD} p-4 border border-stone-200/70 dark:border-slate-800`}>
                                <p className="font-bold">{s.title}</p>
                                <p className={`text-sm ${MUTED}`}>{formatEAT(s.starts_at)} (Kampala time){s.host_name ? ` · ${s.host_name}` : ''}</p>
                                {s.meet_link && registered && <a href={s.meet_link} target="_blank" rel="noreferrer" className="text-brand font-semibold text-sm inline-flex items-center gap-1 mt-2">Join <ExternalLink size={14} /></a>}
                            </li>))}</ul>}
                </div>
                <div>
                    <h2 className="text-2xl font-extrabold">Recordings</h2>
                    {recorded.length === 0
                        ? <p className={`mt-3 ${MUTED}`}>{p.replays ? 'Every session is recorded and added here after it is taught. You can join any time and catch up.' : 'No recordings for this programme.'}</p>
                        : <ul className="mt-4 grid gap-3">{recorded.map(s => (
                            <li key={s.id}><a href={s.recording_url} target="_blank" rel="noreferrer" className={`${CARD} p-4 border border-stone-200/70 dark:border-slate-800 flex items-center gap-3 hover:border-brand`}>
                                <PlayCircle className="text-brand shrink-0" /><span><b>{s.title}</b><br /><span className={`text-sm ${MUTED}`}>{formatEAT(s.starts_at)}</span></span>
                            </a></li>))}</ul>}
                </div>
            </section>

            <section id="register" className="max-w-xl mx-auto px-4 sm:px-6 py-10 scroll-mt-20">
                <div className={`${CARD} p-6 sm:p-8 border border-stone-200/70 dark:border-slate-800 shadow-sm`}>
                    {registered ? Registered : !p.registration_open ? <p className="text-center font-semibold">Registration for this programme is closed.</p> : (
                        <form onSubmit={submit} className="grid gap-3.5">
                            <h2 className="text-2xl font-extrabold">Register for free</h2>
                            <p className={`text-sm ${MUTED}`}>No account or password needed. It takes one minute.{p.replays && ' Joining after it starts is fine, because the sessions are recorded.'}</p>
                            <input className={INPUT} placeholder="Full name" autoComplete="name" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
                            <PhoneField value={f.phone} onChange={v => setF({ ...f, phone: v })} ariaLabel="WhatsApp number" placeholder="WhatsApp number" required autoComplete="tel" className={INPUT} />
                            <input className={INPUT} placeholder="Email" type="email" autoComplete="email" required value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
                            <input className={INPUT} placeholder="Where do you live? (town or district)" value={f.location} onChange={e => setF({ ...f, location: e.target.value })} />
                            <input className={INPUT} placeholder="University, school or organisation (optional)" value={f.organisation} onChange={e => setF({ ...f, organisation: e.target.value })} />
                            {err && <p className="text-sm text-red-600" role="alert">{err}</p>}
                            <button disabled={busy} className={`${BTN_PRIMARY} w-full`}>{busy ? 'Registering…' : 'Register free'}</button>
                            {signedIn && <button type="button" onClick={oneTap} className="text-sm text-brand font-semibold">Already have an account? Enrol with it in one tap</button>}
                            {p.partner_form_url && <a href={p.partner_form_url} target="_blank" rel="noreferrer" className={`text-xs text-center ${MUTED} underline`}>Prefer the organiser&rsquo;s own form?</a>}
                        </form>
                    )}
                </div>
                {(p.contact_phones.length > 0 || p.contact_email) && (
                    <div className={`mt-6 text-sm ${MUTED} flex flex-wrap justify-center gap-x-5 gap-y-2`}>
                        {p.contact_phones.map(n => <a key={n} href={phoneHref(n)} className="inline-flex items-center gap-1.5"><Phone size={14} /> {n}</a>)}
                        {p.contact_email && <a href={`mailto:${p.contact_email}`} className="inline-flex items-center gap-1.5"><Mail size={14} /> {p.contact_email}</a>}
                    </div>
                )}
            </section>
        </div>
    );
};

export default ProgrammePage;
