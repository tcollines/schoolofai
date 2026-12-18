import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../src/lib/supabaseClient';
import WelileTechLink from './learn/WelileTechLink';
import LandingOrb from './landing/LandingOrb';
import {
    Bot,
    Brain,
    Zap,
    Sparkles,
    CheckCircle2,
    ArrowRight,
    GraduationCap,
    Sun,
    Moon,
    BookOpen,
    MessageSquare,
    Award,
    Users,
    Wallet,
    Video,
    X,
    Loader,
    Shield,
    Star,
    Building2,
    TrendingUp,
    Smartphone,
    Wifi,
    CreditCard,
    Headphones,
    Plus,
    Menu,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { formatAmount, getCurrencyPreference, setCurrencyPreference, getExchangeRate, CurrencyType } from '../src/lib/currency';
import { Programme, loadProgrammes, programmeDates, programmePhase } from '../src/lib/programmes';
import ExamBanner from './exam/ExamBanner';
import { COURSE_DEFS, CourseDef, courseImage } from '../src/content/courses';
import type { Course } from '../types';

/** One slide of the front page showcase: a free course or a free programme (such as Beyond Class). */
interface ShowSlide {
    key: string; tab: string; badge: string;
    /** the big headline (course or programme name) and the lime line under it */
    title: string; sub: string; pitch: string; cta: string; to: string; chips: string[]; hasLive: boolean;
    /** photo that fades into the dark background; 'portrait' photos stand on the right at their own width */
    image?: string; imageFit?: 'wide' | 'portrait'; imagePos?: string;
}

/** The four short facts under the showcase headline, for any free course. */
const courseChips = (d: CourseDef): string[] => {
    const unit = ((d.COURSE as { unit?: string }).unit) || 'module';
    const n = d.MODULES.filter(m => m.number > 0).length;
    return [unit === 'part' ? `${d.lessonCount} short lessons` : `${n} short ${unit}s`, unit === 'module' ? 'Quiz after every module' : 'Quizzes as you go', d.hasLive ? 'Live classes or self-paced' : 'Self-paced, any time', 'Free certificate'];
};

const courseSlide = (d: CourseDef, i: number): ShowSlide => ({
    key: d.slug, tab: d.COURSE.short, badge: d.badge,
    title: d.COURSE.short, sub: (d.COURSE as { heroTitle?: string }).heroTitle || 'Learn to use AI with confidence.', pitch: d.pitch, to: `/free/${d.slug}`, chips: courseChips(d), hasLive: d.hasLive,
    cta: i === 0 ? 'Study AI for free' : `Study ${d.COURSE.short} for free`, image: d.heroImage, imageFit: 'wide',
});

/** Hero photos for programmes we have a cut-out for; any other programme uses its poster. */
const PROGRAMME_HERO: Record<string, string> = { 'beyond-class': '/hero/beyond-class.webp' };

const programmeSlide = (p: Programme): ShowSlide => {
    const phase = programmePhase(p);
    const dates = programmeDates(p);
    return {
        key: `programme:${p.slug}`, tab: p.short_title, title: p.short_title, sub: p.tagline || p.title, badge: phase === 'running' ? 'On now' : phase === 'ended' ? 'Recordings' : 'Coming up',
        pitch: `${p.short_title}: ${p.tagline || p.title}.${p.summary ? ` ${p.summary}` : ''}`.replace('..', '.'),
        to: `/programmes/${p.slug}`, cta: p.registration_open ? `Register free for ${p.short_title}` : `See ${p.short_title}`,
        chips: [dates, '100% online', 'Free certificate'].filter(Boolean), hasLive: false,
        image: PROGRAMME_HERO[p.slug] || p.poster_url, imageFit: 'portrait',
    };
};

const SHOWCASE_MS = 8000;

interface LandingPageProps {
    onLoginClick?: () => void;
    onSignupClick?: () => void;
    onGetStarted?: () => void;
    isAuthenticated?: boolean;
    /** published paid courses (not drafts), shown in the "Inside" showcase after the free ones */
    paidCourses?: Course[];
}

/** One slide of the "Inside" showcase: what a course covers, with up to three picture cards and a few smaller topics. */
interface InsideSlide { key: string; kicker: string; title: string; text: string; to: string; cta: string; cards: { k: string; label: string; title: string; text: string; img?: string }[]; more: { k: string; label: string; title: string }[] }

const insideFree = (d: CourseDef): InsideSlide => {
    const unit = ((d.COURSE as { unit?: string }).unit) || 'module';
    const label = unit === 'part' ? 'PART' : 'MODULE';
    const mods = d.MODULES.filter(m => m.number > 0);
    const first = (m: typeof mods[number]) => m.items.find(i => i.kind === 'video');
    return {
        key: d.slug, kicker: `Inside ${d.COURSE.short}`, title: (d.COURSE as { heroTitle?: string }).heroTitle || d.COURSE.short,
        text: d.COURSE.tagline, to: `/free/${d.slug}`, cta: 'See the course',
        cards: mods.slice(0, 3).map(m => ({ k: m.id, label: `${label} ${m.number}`, title: m.title, text: m.blurb, img: first(m) ? `/thumb/${first(m)!.id}.jpg` : undefined })),
        more: mods.slice(3, 6).map(m => ({ k: m.id, label: `${label} ${m.number}`, title: m.title })),
    };
};

const insidePaid = (c: Course, signedIn: boolean): InsideSlide => {
    const secs = (Array.isArray(c.sections) ? c.sections : []) as { id?: string; title?: string; description?: string }[];
    const named = secs.filter(x => x && x.title);
    return {
        key: `paid:${c.id}`, kicker: `Inside ${c.title} · Pro`, title: c.title,
        text: c.description || `${c.lessonsTotal || ''} lessons with ${c.instructor}.`.trim(), to: signedIn ? '/discover' : '/signup', cta: signedIn ? 'See the course' : 'Create an account to enrol',
        cards: [{ k: 'cover', label: [c.category, c.duration && c.duration !== '0h' ? c.duration : ''].filter(Boolean).join(' · ').toUpperCase(), title: c.title, text: c.instructor && c.instructor !== 'Unknown Instructor' ? `With ${c.instructor}` : '', img: c.image },
            ...named.slice(0, 2).map((x, i) => ({ k: x.id || `s${i}`, label: `SECTION ${i + 1}`, title: String(x.title), text: String(x.description || '').slice(0, 120) }))],
        more: named.length > 2 ? named.slice(2, 5).map((x, i) => ({ k: x.id || `m${i}`, label: `SECTION ${i + 3}`, title: String(x.title) }))
            : (c.outcomes || []).filter(Boolean).slice(0, 3).map((o, i) => ({ k: `o${i}`, label: 'YOU WILL', title: String(o) })),
    };
};

const INSIDE_MS = 9000;

/** "Inside" showcase: rolls through every course on the site, free first, then paid courses that are ready. */
const InsideCourses: React.FC<{ slides: InsideSlide[] }> = ({ slides }) => {
    const [idx, setIdx] = useState(0);
    const [paused, setPaused] = useState(false);
    const n = slides.length;
    useEffect(() => {
        if (paused || n < 2) return;
        const t = window.setTimeout(() => setIdx(i => (i + 1) % n), INSIDE_MS);
        return () => window.clearTimeout(t);
    }, [idx, paused, n]);
    const go = (step: number) => setIdx(i => (i + step + n) % n);
    const swipe = useRef<{ x: number; y: number } | null>(null);
    if (!n) return null;
    const s = slides[Math.min(idx, n - 1)];
    return (
        <section id="course" aria-roledescription="carousel" aria-label="What each course covers"
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
            onTouchStart={e => { swipe.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
            onTouchEnd={e => { const s0 = swipe.current; swipe.current = null; if (!s0) return; const dx = e.changedTouches[0].clientX - s0.x, dy = e.changedTouches[0].clientY - s0.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { setPaused(true); go(dx < 0 ? 1 : -1); } }}
            className="scroll-mt-24 relative overflow-hidden rounded-[32px] sm:rounded-[36px] bg-brand text-white px-6 sm:px-14 py-10 sm:py-[52px]">
            <span aria-hidden="true" className="absolute -right-[120px] -top-[140px] w-[440px] h-[440px] rounded-full bg-brand-mid" />
            <div key={s.key} aria-live={paused ? 'polite' : 'off'} className="relative motion-safe:animate-[tour-in_.35s_ease-out]">
                <div className="flex flex-wrap items-end justify-between gap-5">
                    <div className="max-w-[680px]">
                        <p className="m-0 text-[13px] font-extrabold tracking-[0.14em] uppercase text-lime-200">{s.kicker}</p>
                        <h2 className="mt-2.5 mb-0 text-[30px] sm:text-[42px] leading-[1.08] font-extrabold tracking-[-0.03em]">{s.title}</h2>
                        <p className="mt-3 mb-0 text-[16px] sm:text-[17px] leading-relaxed text-[#E6DEFF] line-clamp-3">{s.text}</p>
                    </div>
                    <Link to={s.to} className="press inline-flex items-center h-[52px] px-6 rounded-full bg-white text-brand text-[15px] font-extrabold no-underline">{s.cta}</Link>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {s.cards.map(m => (
                        <article key={m.k} className="lift bg-white text-ink rounded-[24px] p-2.5">
                            {m.img && <img src={m.img} alt="" loading="lazy" className="w-full aspect-video object-cover rounded-[16px] block bg-brand-soft" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />}
                            <div className="px-2 pt-3 pb-2">
                                {m.label && <p className="m-0 text-[12px] font-extrabold text-brand">{m.label}</p>}
                                <h3 className="mt-1 mb-0 text-[17px] font-extrabold tracking-[-0.01em]">{m.title}</h3>
                                {m.text && <p className="mt-1 mb-0 text-[13px] leading-normal text-[#6B6680] line-clamp-3">{m.text}</p>}
                            </div>
                        </article>
                    ))}
                </div>
                {s.more.length > 0 && (
                    <div className="mt-3.5 grid grid-cols-1 md:grid-cols-3 gap-3.5">
                        {s.more.map(m => (
                            <div key={m.k} className="bg-brand-mid rounded-[20px] p-[18px]">
                                <p className="m-0 text-[12px] font-extrabold text-lime-200">{m.label}</p>
                                <p className="mt-1 mb-0 text-[16px] font-extrabold">{m.title}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            {n > 1 && (
                <div className="relative mt-7 flex items-center gap-3">
                    <button type="button" aria-label="Previous course" onClick={() => { setPaused(true); go(-1); }} className="press shrink-0 w-10 h-10 rounded-full bg-brand-mid text-white inline-flex items-center justify-center"><ChevronLeft size={18} /></button>
                    <div role="tablist" aria-label="Choose a course" className="no-scrollbar min-w-0 flex-1 flex items-center gap-1.5 overflow-x-auto">
                        {slides.map((x, i) => (
                            <button key={x.key} type="button" role="tab" aria-selected={i === idx} aria-label={x.kicker.replace(/^Inside /, '')} onClick={() => { setPaused(true); setIdx(i); }}
                                className={`shrink-0 h-2.5 rounded-full transition-all ${i === idx ? 'w-8 bg-lime-200' : 'w-2.5 bg-white/40 hover:bg-white/70'}`} />
                        ))}
                    </div>
                    <span className="shrink-0 text-[13px] font-bold text-[#E6DEFF]">{idx + 1} / {n}</span>
                    <button type="button" aria-label="Next course" onClick={() => { setPaused(true); go(1); }} className="press shrink-0 w-10 h-10 rounded-full bg-brand-mid text-white inline-flex items-center justify-center"><ChevronRight size={18} /></button>
                </div>
            )}
        </section>
    );
};

const FREE_SHOWN = 3;

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, onSignupClick, onGetStarted, isAuthenticated = false, paidCourses = [] }) => {
    const [allFree, setAllFree] = useState(false);
    const insideSlides = React.useMemo(() => [...COURSE_DEFS.map(insideFree), ...paidCourses.map(c => insidePaid(c, isAuthenticated))], [paidCourses, isAuthenticated]);
    const [isDark, setIsDark] = useState(() => {
        return document.documentElement.classList.contains('dark');
    });

    const [currency, setCurrency] = useState<CurrencyType>(getCurrencyPreference);
    const [outreachButtonVisible, setOutreachButtonVisible] = useState<boolean>(false);
    const [outreachButtonLabel, setOutreachButtonLabel] = useState<string>('Register for AI Classes');
    const [outreachTargetUrl, setOutreachTargetUrl] = useState<string>('/register');

    useEffect(() => {
        const applyPortalSettings = (ps: any) => {
            if (!ps || typeof ps !== 'object') return;
            setOutreachButtonVisible(Boolean(ps.website_button_visible));
            if (ps.website_button_label && String(ps.website_button_label).trim()) {
                setOutreachButtonLabel(String(ps.website_button_label).trim());
            } else {
                setOutreachButtonLabel(ps.outreach_mode_enabled ? 'Join an Outreach Event' : 'Register for AI Classes');
            }
            if (ps.outreach_mode_enabled && ps.active_campaign_name && String(ps.active_campaign_name).trim()) {
                setOutreachTargetUrl(`/register?event=${encodeURIComponent(String(ps.active_campaign_name).trim())}`);
            } else {
                setOutreachTargetUrl('/register');
            }
        };

        try {
            const cached = localStorage.getItem('welile_outreach_portal_settings_v1');
            if (cached) {
                applyPortalSettings(JSON.parse(cached));
            }
        } catch {
            // ignore
        }

        const loadRemotePortalSettings = async () => {
            try {
                const { data } = await supabase
                    .from('courses')
                    .select('sections')
                    .eq('category', '__OUTREACH_CONFIG__')
                    .limit(1);
                const ps = data?.[0]?.sections?.portal_settings;
                if (ps) {
                    applyPortalSettings(ps);
                    localStorage.setItem('welile_outreach_portal_settings_v1', JSON.stringify(ps));
                }
            } catch {
                // ignore
            }
        };

        loadRemotePortalSettings();
        window.addEventListener('outreach-portal-settings-update', loadRemotePortalSettings);
        return () => {
            window.removeEventListener('outreach-portal-settings-update', loadRemotePortalSettings);
        };
    }, []);

    useEffect(() => {
        const handleCurrencyChange = () => {
            setCurrency(getCurrencyPreference());
        };
        window.addEventListener('currency-change', handleCurrencyChange);
        return () => {
            window.removeEventListener('currency-change', handleCurrencyChange);
        };
    }, []);

    const handleCurrencyToggle = (cur: CurrencyType) => {
        setCurrency(cur);
        setCurrencyPreference(cur);
    };

    const [showInquiryModal, setShowInquiryModal] = useState(false);
    const [mobileNav, setMobileNav] = useState(false);
    // Front page showcase of the running free courses: moves on by itself, stops while someone is reading or pointing at it
    // Featured free programmes (Beyond Class and later ones) join the showcase right after the first course
    const [programmes, setProgrammes] = useState<Programme[]>([]);
    useEffect(() => { void loadProgrammes().then(l => setProgrammes(l.filter(x => x.featured && programmePhase(x) !== 'ended'))); }, []);
    const slides: ShowSlide[] = React.useMemo(() => {
        const courses = COURSE_DEFS.map(courseSlide);
        return [courses[0], ...programmes.map(programmeSlide), ...courses.slice(1)].filter(Boolean);
    }, [programmes]);
    const [showIdx, setShowIdx] = useState(0);
    const [showPaused, setShowPaused] = useState(false);
    const show = slides[showIdx] || slides[0];
    useEffect(() => {
        if (showPaused || slides.length < 2) return;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        const t = window.setTimeout(() => setShowIdx(i => (i + 1) % slides.length), SHOWCASE_MS);
        return () => window.clearTimeout(t);
    }, [showIdx, showPaused, slides.length]);
    const go = (step: number) => setShowIdx(i => (i + step + slides.length) % slides.length);
    // Keep the chosen course's tab in view in the sideways row
    const tabRow = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const row = tabRow.current; const tab = row?.querySelector<HTMLElement>(`[data-idx="${showIdx}"]`);
        if (row && tab) { const r = row.getBoundingClientRect(), t = tab.getBoundingClientRect(); row.scrollTo({ left: row.scrollLeft + (t.left - r.left) - (r.width - t.width) / 2, behavior: 'smooth' }); }
    }, [showIdx]);
    // Mouse drag on the tab row (touch already scrolls natively); a drag never counts as a click
    const drag = useRef({ on: false, x: 0, left: 0, moved: false });
    const onDragStart = (e: React.PointerEvent) => { if (e.pointerType !== 'mouse' || !tabRow.current) return; drag.current = { on: true, x: e.clientX, left: tabRow.current.scrollLeft, moved: false }; };
    const onDragMove = (e: React.PointerEvent) => {
        if (!drag.current.on || !tabRow.current) return;
        const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 4) drag.current.moved = true;
        tabRow.current.scrollLeft = drag.current.left - dx;
    };
    const onDragEnd = () => { drag.current.on = false; };
    const onDragClick = (e: React.MouseEvent) => { if (drag.current.moved) { e.stopPropagation(); e.preventDefault(); drag.current.moved = false; } };
    // Swipe left or right on the course text to move between courses on a phone
    const swipe = useRef<{ x: number; y: number } | null>(null);
    const onSwipeStart = (e: React.TouchEvent) => { if ((e.target as HTMLElement).closest('[role="tablist"]')) return; swipe.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
    const onSwipeEnd = (e: React.TouchEvent) => {
        const s0 = swipe.current; swipe.current = null; if (!s0) return;
        const dx = e.changedTouches[0].clientX - s0.x, dy = e.changedTouches[0].clientY - s0.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { setShowPaused(true); go(dx < 0 ? 1 : -1); }
    };
    const [inquiryName, setInquiryName] = useState('');
    const [inquiryEmail, setInquiryEmail] = useState('');
    const [inquiryMessage, setInquiryMessage] = useState('');
    const [isInquirySubmitting, setIsInquirySubmitting] = useState(false);

    const handleSendInquiry = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inquiryName.trim() || !inquiryEmail.trim()) {
            alert("Please fill in your name and email.");
            return;
        }
        setIsInquirySubmitting(true);
        try {
            const { error } = await supabase
                .from('mails')
                .insert({
                    name: inquiryName,
                    email: inquiryEmail,
                    message: inquiryMessage || 'Corporate inquiry from landing page.',
                    type: 'INQUIRY'
                });
            if (error) throw error;
            
            alert(`Thank you, ${inquiryName}! Your corporate enrollment inquiry has been submitted. Our team will contact you at ${inquiryEmail} within 24 hours.`);
            setShowInquiryModal(false);
            setInquiryName('');
            setInquiryEmail('');
            setInquiryMessage('');
            window.dispatchEvent(new Event('new-mail-notification'));
        } catch (err) {
            console.error(err);
            alert("Failed to submit inquiry.");
        } finally {
            setIsInquirySubmitting(false);
        }
    };

    useEffect(() => {
        const handleThemeChange = () => {
            setIsDark(document.documentElement.classList.contains('dark'));
        };
        window.addEventListener('theme-change', handleThemeChange);
        return () => window.removeEventListener('theme-change', handleThemeChange);
    }, []);

    const toggleTheme = () => {
        const nextDark = !isDark;
        setIsDark(nextDark);
        if (nextDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
        window.dispatchEvent(new Event('theme-change'));
    };

    const start = onSignupClick || onGetStarted;
    const features = [
        { icon: BookOpen, tone: 'bg-brand-soft text-brand', title: 'AI ICT Syllabus Generator', text: 'Type any technology topic and AI drafts a structured syllabus, from networking and databases to cybersecurity and programming.' },
        { icon: MessageSquare, tone: 'bg-lime-100 text-lime-800', title: 'Real-time ICT Code Tutor', text: 'Instant explanations of code, bugs and database schemas, right beside the video.' },
        { icon: Video, tone: 'bg-mint-soft text-mint', title: 'Hands-on ICT Video Labs', text: 'See systems, networks and cloud setups built step by step.' },
        { icon: Award, tone: 'bg-[#FFF4CC] text-[#7A5A00]', title: 'Professional ICT Certification', text: 'Certificates with a public verify link and QR code.' },
        { icon: Users, tone: 'bg-brand-soft text-brand', title: 'ICT Collaborative Forums', text: 'Ask questions under any lesson and learn with classmates.' },
    ];
    const faq = [
        { q: 'Do I need to pay anything?', a: 'No. The course and the certificate are free, sponsored by Welile Technologies.' },
        { q: 'Do I need a computer?', a: 'A smartphone is enough. Videos adapt to slow connections, and every lesson has written notes too.' },
        { q: 'How long does it take?', a: 'About 6 hours in total. Most people finish in one to two weeks, studying a little each day.' },
        { q: 'Do I have to attend the live classes?', a: 'No. Join the live classes (Wednesday and Friday at 2:00 pm, East Africa Time), or study at your own pace. Both are free and lead to the same certificate.' },
        { q: 'How do I get the certificate?', a: 'Finish every lesson, pass each module quiz, and pass the final assessment. Your certificate is issued instantly and can be verified online.' },
        { q: 'Which AI tool do I need?', a: 'Any major chatbot works. The course is tool-neutral and shows you how to pick one.' },
    ];
    const navLinks = [
        { href: '#free-courses', label: 'Free courses' },
        { href: '#how', label: 'How it works' },
        { href: '#features', label: 'Features' },
        { href: '#pricing', label: 'Pricing' },
        { href: '#faq', label: 'FAQ' },
    ];
    const tick = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D7F27A" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>;
    const planTick = (dark = false) => <CheckCircle2 size={17} className={`shrink-0 ${dark ? 'text-lime-200' : 'text-brand dark:text-violet-300'}`} />;

    return (
        <div className="min-h-screen bg-panel dark:bg-night text-ink dark:text-slate-100 font-sans transition-colors duration-200">
            {/* Navigation */}
            <nav aria-label="Main" className="frost fixed top-0 left-0 right-0 z-50">
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-[72px] flex items-center gap-3">
                    <Link to="/" aria-label="Welile School of AI home" className="shrink-0"><img src="/schoolofai-logo.png" alt="Welile School of AI" className="h-12 object-contain" /></Link>
                    <div className="hidden lg:flex items-center gap-1 ml-6 p-1 rounded-full bg-white/70 dark:bg-night-2">
                        {navLinks.map(l => (
                            <a key={l.href} href={l.href} className="h-10 px-4 inline-flex items-center rounded-full text-[14px] font-bold text-[#4A4560] dark:text-slate-300 hover:bg-white dark:hover:bg-night-3 hover:text-brand no-underline transition-colors">{l.label}</a>
                        ))}
                    </div>
                    <div className="flex-1" />
                    <button
                        onClick={() => handleCurrencyToggle(currency === 'USD' ? 'UGX' : 'USD')}
                        className="press hidden sm:inline-flex h-11 px-3.5 items-center rounded-[14px] bg-white dark:bg-night-2 text-[13px] font-extrabold"
                        title="Toggle currency (USD / UGX)"
                        aria-label={`Currency: ${currency}. Switch currency`}
                    >{currency}</button>
                    <button
                        onClick={toggleTheme}
                        className="press w-11 h-11 inline-flex items-center justify-center rounded-[14px] bg-white dark:bg-night-2 text-[#6B6680] dark:text-slate-300"
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >{isDark ? <Sun size={18} /> : <Moon size={18} />}</button>
                    {isAuthenticated ? (
                        <button onClick={onLoginClick} className="press h-11 px-5 rounded-full bg-brand text-white text-[14px] font-bold whitespace-nowrap">Go to dashboard</button>
                    ) : (
                        <>
                            <button onClick={onLoginClick} className="press hidden sm:inline-flex h-11 px-4 items-center rounded-full text-[14px] font-bold hover:text-brand">Sign in</button>
                            <button onClick={start} className="press h-11 px-5 rounded-full bg-brand text-white text-[14px] font-bold whitespace-nowrap">Start free</button>
                        </>
                    )}
                    <button onClick={() => setMobileNav(v => !v)} aria-expanded={mobileNav} aria-label="Menu" className="press lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-[14px] bg-white dark:bg-night-2">
                        {mobileNav ? <X size={19} /> : <Menu size={19} />}
                    </button>
                </div>
                {mobileNav && (
                    <div className="lg:hidden px-4 pb-4">
                        <div className="rounded-[22px] bg-white dark:bg-night-2 p-2 flex flex-col">
                            {navLinks.map(l => <a key={l.href} href={l.href} onClick={() => setMobileNav(false)} className="h-12 px-4 flex items-center rounded-[14px] text-[15px] font-bold no-underline text-ink dark:text-white hover:bg-panel dark:hover:bg-night-3">{l.label}</a>)}
                            {!isAuthenticated && <button onClick={onLoginClick} className="h-12 px-4 text-left rounded-[14px] text-[15px] font-bold hover:bg-panel dark:hover:bg-night-3">Sign in</button>}
                            <button onClick={() => handleCurrencyToggle(currency === 'USD' ? 'UGX' : 'USD')} className="h-12 px-4 text-left rounded-[14px] text-[15px] font-bold hover:bg-panel dark:hover:bg-night-3">Currency: {currency}</button>
                        </div>
                    </div>
                )}
            </nav>

            <main className="max-w-[1280px] mx-auto px-3 sm:px-6 pt-[88px] pb-10 flex flex-col gap-6 sm:gap-8">
                <ExamBanner />
                {/* HERO */}
                <section className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-night text-white px-6 sm:px-10 lg:px-14 py-10 sm:py-12 lg:py-14 flex flex-col md:flex-row md:items-center gap-8 lg:gap-10">
                    {/* the slide's photo, faded into the dark background behind the orb */}
                    {show.image && (
                        <div key={`img-${show.key}`} aria-hidden="true" className="pointer-events-none absolute inset-0 motion-safe:animate-[tour-in_.6s_ease-out]">
                            <img src={show.image} alt="" className={show.imageFit === 'portrait'
                                ? 'absolute right-0 bottom-0 h-[60%] md:h-full w-auto max-w-none opacity-35 md:opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_40%)] md:[mask-image:linear-gradient(to_right,transparent,black_45%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_40%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent,black_45%)]'
                                : 'absolute right-0 bottom-0 h-[55%] md:h-full w-full md:w-[68%] object-cover opacity-35 md:opacity-55 [mask-image:linear-gradient(to_bottom,transparent,black_45%)] md:[mask-image:linear-gradient(to_right,transparent,black_40%,black_85%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_45%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent,black_40%,black_85%,transparent)]'}
                                style={show.imagePos ? { objectPosition: show.imagePos } : undefined} />
                            <span className="absolute inset-0 bg-night/25 mix-blend-multiply" />
                        </div>
                    )}
                    <span aria-hidden="true" className="absolute -left-24 -bottom-40 w-[420px] h-[420px] rounded-full bg-night-2" />
                    <div className="relative min-w-0 md:flex-[1.2_1_0%]">
                        <p className="m-0 inline-flex flex-wrap items-center gap-1.5 px-3.5 py-2 rounded-full bg-night-3 text-[12px] font-extrabold tracking-[0.08em] uppercase text-lime-200">
                            Free courses, sponsored by <WelileTechLink />
                        </p>
                        {/* The headline follows the course on show: its name, then its promise in lime */}
                        <h1 key={`h-${show.key}`} className="mt-5 mb-0 motion-safe:animate-[tour-in_.35s_ease-out]">
                            <span className="block text-[38px] sm:text-[46px] lg:text-[54px] xl:text-[60px] leading-[1.02] font-extrabold tracking-[-0.035em]">{show.title}</span>
                            <span className="block mt-2 text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-lime-200 max-w-[560px]">{show.sub}</span>
                        </h1>
                        {/* Running free courses: one slide per course, rotating; the orb and colours stay the same */}
                        <div aria-roledescription="carousel" aria-label="Free courses" onTouchStart={onSwipeStart} onTouchEnd={onSwipeEnd} onMouseEnter={() => setShowPaused(true)} onMouseLeave={() => setShowPaused(false)} onFocus={() => setShowPaused(true)} onBlur={() => setShowPaused(false)}>
                            <div key={show.key} aria-live={showPaused ? 'polite' : 'off'} className="motion-safe:animate-[tour-in_.35s_ease-out]">
                                <p className="mt-5 mb-0 text-[16px] lg:text-[18px] leading-relaxed text-[#CFC8DC] max-w-[520px]">{show.pitch}</p>
                                <div className="mt-8 flex flex-wrap gap-3">
                                    <Link to={show.to} className="press inline-flex items-center gap-2.5 h-14 pl-6 pr-2 rounded-full bg-lime-200 text-night text-[16px] font-extrabold no-underline">
                                        {show.cta}
                                        <span className="w-10 h-10 rounded-full bg-night text-lime-200 inline-flex items-center justify-center"><ArrowRight size={18} /></span>
                                    </Link>
                                    <button onClick={onGetStarted} className="press inline-flex items-center h-14 px-6 rounded-full bg-night-3 text-white text-[16px] font-bold">
                                        {isAuthenticated ? 'Go to my dashboard' : 'Create an account'}
                                    </button>
                                </div>
                                <ul className="mt-8 p-0 list-none flex flex-wrap gap-2.5">
                                    {show.chips.map(t => (
                                        <li key={t} className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] bg-night-2 text-[13px] font-semibold text-[#E6E1EE]">{tick}{t}</li>
                                    ))}
                                </ul>
                            </div>
                            {slides.length > 1 && (
                                <div className="mt-6 flex items-center gap-2">
                                    <button type="button" aria-label="Previous course" onClick={() => go(-1)} className="press shrink-0 w-9 h-9 rounded-full bg-night-3 text-white inline-flex items-center justify-center"><ChevronLeft size={18} /></button>
                                    {/* One row that scrolls sideways: drag it with the mouse, swipe it on a phone */}
                                    <div ref={tabRow} role="tablist" aria-label="Choose a free course or programme"
                                        onPointerDown={onDragStart} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerLeave={onDragEnd} onClickCapture={onDragClick}
                                        className="no-scrollbar min-w-0 flex-1 flex items-center gap-2 overflow-x-auto snap-x cursor-grab active:cursor-grabbing select-none [mask-image:linear-gradient(to_right,black_85%,transparent)] [-webkit-mask-image:linear-gradient(to_right,black_85%,transparent)] pr-8">
                                        {slides.map((d, i) => (
                                            <button key={d.key} type="button" role="tab" aria-selected={i === showIdx} data-idx={i} onClick={() => setShowIdx(i)} draggable={false}
                                                className={`press snap-start shrink-0 h-9 px-3.5 rounded-full text-[13px] font-extrabold inline-flex items-center gap-2 whitespace-nowrap ${i === showIdx ? 'bg-lime-200 text-night' : 'bg-night-3 text-[#CFC8DC] hover:text-white'}`}>
                                                {d.tab}
                                                <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${i === showIdx ? 'bg-night text-lime-200' : 'bg-night-2 text-lime-200'}`}>{d.badge}</span>
                                            </button>
                                        ))}
                                    </div>
                                    <button type="button" aria-label="Next course" onClick={() => go(1)} className="press shrink-0 w-9 h-9 rounded-full bg-night-3 text-white inline-flex items-center justify-center"><ChevronRight size={18} /></button>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="relative md:flex-[1_1_0%] min-w-0 flex justify-center">
                        <LandingOrb className="max-w-[300px] sm:max-w-[380px] md:max-w-[460px]" showLive={show.hasLive} />
                    </div>
                </section>

                {/* FREE COURSES: every running free course, same card for each */}
                <section id="free-courses" aria-labelledby="free-courses-title" className="scroll-mt-24 rounded-[28px] bg-white dark:bg-night-2 px-6 sm:px-8 py-6">
                    <p className="m-0 text-[12px] font-extrabold tracking-[0.08em] uppercase text-brand dark:text-violet-300">Free courses</p>
                    <h2 id="free-courses-title" className="mt-1 mb-0 text-[22px] sm:text-[26px] font-extrabold tracking-[-0.02em] leading-tight">Pick a course. Every one is free, with a certificate.</h2>
                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                        {(allFree ? COURSE_DEFS : COURSE_DEFS.slice(0, FREE_SHOWN)).map(d => (
                            <Link key={d.slug} to={`/free/${d.slug}`} className="group lift press rounded-[22px] bg-panel dark:bg-night-3/60 p-5 flex flex-col no-underline text-ink dark:text-white">
                                <span className="relative -mx-2 -mt-2 mb-4 block overflow-hidden rounded-[16px] bg-brand-soft dark:bg-night-3">
                                    <img src={courseImage(d)} alt="" loading="lazy" className="block w-full aspect-[16/9] object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" onError={e => { (e.currentTarget as HTMLImageElement).style.visibility = 'hidden'; }} />
                                    <span className="absolute left-3 bottom-3 px-2.5 py-1 rounded-full bg-lime-200 text-ink text-[11px] font-extrabold uppercase">Free</span>
                                </span>
                                <span className="self-start px-2.5 py-1 rounded-full bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-200 text-[11px] font-extrabold">{d.badge}</span>
                                <h3 className="mt-3 mb-0 text-[18px] font-extrabold tracking-[-0.01em] leading-snug">{d.COURSE.short}</h3>
                                <p className="mt-1 mb-0 text-[14px] leading-relaxed text-[#6B6680] dark:text-slate-400 flex-1 line-clamp-3">{d.COURSE.tagline}</p>
                                <p className="mt-3 mb-0 text-[13px] font-bold text-[#4A4560] dark:text-slate-300">Free · {d.COURSE.hours} · {d.COURSE.level} · Certificate</p>
                                <span className="mt-4 self-start inline-flex items-center gap-2 h-10 pl-4 pr-1.5 rounded-full bg-brand text-white text-[14px] font-extrabold">
                                    See the course
                                    <span className="w-7 h-7 rounded-full bg-white text-brand inline-flex items-center justify-center"><ArrowRight size={14} /></span>
                                </span>
                            </Link>
                        ))}
                    </div>
                    {COURSE_DEFS.length > FREE_SHOWN && (
                        <div className="mt-5 flex justify-center">
                            <button type="button" onClick={() => { if (allFree) document.getElementById('free-courses')?.scrollIntoView({ behavior: 'smooth' }); setAllFree(v => !v); }} aria-expanded={allFree}
                                className="press inline-flex items-center gap-2 h-12 pl-6 pr-2 rounded-full bg-night text-white dark:bg-lime-200 dark:text-night text-[15px] font-extrabold">
                                {allFree ? 'Show fewer courses' : `See all ${COURSE_DEFS.length} free courses`}
                                <span className="w-8 h-8 rounded-full bg-lime-200 text-night dark:bg-night dark:text-lime-200 inline-flex items-center justify-center"><ArrowRight size={15} className={allFree ? '-rotate-90' : 'rotate-90'} /></span>
                            </button>
                        </div>
                    )}
                </section>

                {/* TRUST STRIP */}
                <section aria-label="Made for how you learn" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {[
                        { icon: Smartphone, tone: 'bg-brand-soft text-brand', t: 'Any smartphone', s: 'No computer needed' },
                        { icon: Wifi, tone: 'bg-lime-100 text-lime-800', t: 'Data saver', s: 'Audio-only lessons and notes' },
                        { icon: MessageSquare, tone: 'bg-mint-soft text-mint', t: 'WhatsApp reminders', s: 'Before every live class' },
                        { icon: CreditCard, tone: 'bg-[#FFF4CC] text-[#7A5A00]', t: 'MoMo and Airtel Money', s: 'When you upgrade' },
                    ].map(x => (
                        <div key={x.t} className="bg-white dark:bg-night-2 rounded-[22px] p-[18px] flex items-center gap-3.5">
                            <span className={`w-11 h-11 rounded-[14px] inline-flex items-center justify-center shrink-0 ${x.tone}`}><x.icon size={20} /></span>
                            <span><span className="block text-[15px] font-extrabold">{x.t}</span><span className="block text-[13px] text-[#6B6680] dark:text-slate-400">{x.s}</span></span>
                        </div>
                    ))}
                </section>

                {/* INSIDE EACH COURSE: rolls through every course, free and ready paid ones */}
                <InsideCourses slides={insideSlides} />

                {/* HOW IT WORKS */}
                <section id="how" className="scroll-mt-24">
                    <p className="m-0 text-[13px] font-extrabold tracking-[0.14em] uppercase text-brand dark:text-violet-300">How it works</p>
                    <h2 className="mt-2 mb-0 text-[30px] sm:text-[40px] font-extrabold tracking-[-0.03em] leading-tight">Two ways to learn. One certificate.</h2>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-night-2 rounded-[26px] p-6">
                            <div className="rounded-[18px] bg-panel dark:bg-night-3 p-3 flex gap-2" aria-hidden="true">
                                <span className="flex-1 h-10 rounded-[12px] bg-brand text-white text-[13px] font-bold inline-flex items-center justify-center gap-1.5"><Video size={15} />Video</span>
                                <span className="flex-1 h-10 rounded-[12px] bg-white dark:bg-night-2 text-[13px] font-bold inline-flex items-center justify-center gap-1.5"><Headphones size={15} />Audio only</span>
                            </div>
                            <h3 className="mt-5 mb-0 text-[19px] font-extrabold">1. Watch or listen</h3>
                            <p className="mt-1.5 mb-0 text-[14px] leading-relaxed text-[#6B6680] dark:text-slate-400">Short lessons that work on slow connections. Switch to audio only to save data.</p>
                        </div>
                        <div className="bg-white dark:bg-night-2 rounded-[26px] p-6">
                            <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                                {['MON', 'WED', 'FRI'].map(d => <span key={d} className="rounded-[14px] bg-brand-soft dark:bg-night-3 py-2.5 text-center"><span className="block text-[11px] font-extrabold text-brand dark:text-violet-300">{d}</span><span className="block text-[16px] font-extrabold">2 pm</span></span>)}
                            </div>
                            <h3 className="mt-5 mb-0 text-[19px] font-extrabold">2. Join live, or go at your pace</h3>
                            <p className="mt-1.5 mb-0 text-[14px] leading-relaxed text-[#6B6680] dark:text-slate-400">Live classes every Wednesday and Friday at 2:00 pm EAT. Attend and those lessons count as done.</p>
                        </div>
                        <div className="bg-white dark:bg-night-2 rounded-[26px] p-6">
                            <div className="rounded-[18px] bg-lime-100 border-2 border-dashed border-lime-200 px-4 py-3 text-center" aria-hidden="true">
                                <span className="block text-[10px] font-extrabold tracking-[0.2em] text-lime-800">CERTIFICATE</span>
                                <span className="block font-cert text-[20px] italic text-ink">Your name here</span>
                                <span className="block text-[11px] font-bold text-lime-800">AI Fundamentals</span>
                            </div>
                            <h3 className="mt-5 mb-0 text-[19px] font-extrabold">3. Earn your certificate</h3>
                            <p className="mt-1.5 mb-0 text-[14px] leading-relaxed text-[#6B6680] dark:text-slate-400">Pass each module quiz and the final test. Your certificate is issued instantly and can be verified online.</p>
                        </div>
                    </div>
                </section>

                {/* FEATURES */}
                <section id="features" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-4">
                    <div className="bg-white dark:bg-night-2 rounded-[32px] p-6 sm:p-9">
                        <p className="m-0 text-[13px] font-extrabold tracking-[0.14em] uppercase text-brand dark:text-violet-300">The platform</p>
                        <h2 className="mt-2 mb-0 text-[28px] sm:text-[34px] font-extrabold tracking-[-0.03em] leading-tight">Everything you need to keep going after the free course.</h2>
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {features.map(f => (
                                <div key={f.title} className="rounded-[20px] bg-panel dark:bg-night-3/60 p-4">
                                    <span className={`w-10 h-10 rounded-[12px] inline-flex items-center justify-center ${f.tone}`}><f.icon size={19} /></span>
                                    <h3 className="mt-3 mb-0 text-[15px] font-extrabold">{f.title}</h3>
                                    <p className="mt-1 mb-0 text-[13px] leading-relaxed text-[#6B6680] dark:text-slate-400">{f.text}</p>
                                </div>
                            ))}
                            <div className="rounded-[20px] bg-night text-white p-4">
                                <span className="w-10 h-10 rounded-[12px] inline-flex items-center justify-center bg-night-3 text-lime-200"><Wallet size={19} /></span>
                                <h3 className="mt-3 mb-0 text-[15px] font-extrabold">Wallet</h3>
                                <p className="mt-1 mb-0 text-[13px] leading-relaxed text-[#C9C3E6]">Fund your wallet, track transactions and buy specialty modules, paid with MTN MoMo or Airtel Money.</p>
                                <div className="mt-3 flex gap-2"><span className="px-2.5 py-1 rounded-full bg-[#FFCC00] text-night text-[11px] font-extrabold">MTN MoMo</span><span className="px-2.5 py-1 rounded-full bg-[#E40000] text-white text-[11px] font-extrabold">Airtel Money</span></div>
                            </div>
                        </div>
                    </div>
                    <div className="relative overflow-hidden bg-lime-200 text-night rounded-[32px] p-6 sm:p-9 flex flex-col">
                        <p className="m-0 text-[13px] font-extrabold tracking-[0.14em] uppercase text-lime-900">Your instructor</p>
                        <img src="/instructor/timothy.webp" alt="Timothy Christian Waniaye" className="mt-5 w-[150px] h-[150px] rounded-full object-cover border-[6px] border-white" loading="lazy" />
                        <h2 className="mt-5 mb-0 text-[28px] font-extrabold tracking-[-0.02em] leading-tight">Timothy Christian Waniaye</h2>
                        <p className="mt-1.5 mb-0 text-[14px] font-semibold text-lime-900">Welile School of AI · teaches the videos and live classes</p>
                        <p className="mt-6 mb-2 text-[12px] font-extrabold tracking-[0.12em] uppercase text-lime-900">Made for</p>
                        <ul className="m-0 p-0 list-none flex flex-wrap gap-2">
                            {['Students and school leavers', 'Job seekers and freelancers', 'Small business owners', 'Anyone curious, no tech background'].map(t => (
                                <li key={t} className="px-3 py-2 rounded-[12px] bg-white/70 text-[13px] font-bold">{t}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* PRICING */}
                <section id="pricing" className="scroll-mt-24">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="m-0 text-[13px] font-extrabold tracking-[0.14em] uppercase text-brand dark:text-violet-300">Pricing</p>
                            <h2 className="mt-2 mb-0 text-[30px] sm:text-[40px] font-extrabold tracking-[-0.03em] leading-tight">Start free. Upgrade when you're ready.</h2>
                        </div>
                        <div role="radiogroup" aria-label="Currency" className="inline-flex p-1 rounded-[14px] bg-white dark:bg-night-2">
                            {(['USD', 'UGX'] as CurrencyType[]).map(c => (
                                <button key={c} type="button" role="radio" aria-checked={currency === c} onClick={() => handleCurrencyToggle(c)}
                                    className={`press h-10 px-4 rounded-[11px] text-[13px] font-extrabold ${currency === c ? 'bg-brand text-white' : 'text-[#6B6680] dark:text-slate-400'}`}>
                                    {c === 'USD' ? 'USD $' : 'UGX USh'}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
                        <div className="bg-white dark:bg-night-2 rounded-[28px] p-6 flex flex-col">
                            <h3 className="m-0 text-[18px] font-extrabold">Basic</h3>
                            <p className="mt-3 mb-0 text-[38px] font-extrabold tracking-[-0.03em]">Free</p>
                            <p className="m-0 text-[13px] text-[#6B6680] dark:text-slate-400">Free courses and certificates</p>
                            <ul className="mt-5 mb-6 p-0 list-none space-y-2.5 text-[14px] flex-1">
                                <li className="flex gap-2.5">{planTick()}All free courses and certificates</li>
                                <li className="flex gap-2.5">{planTick()}Introduction modules</li>
                                <li className="flex gap-2.5">{planTick()}Community discussions</li>
                            </ul>
                            <button onClick={start} className="press h-12 rounded-[14px] bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-200 text-[14px] font-extrabold">Start free</button>
                        </div>
                        <div className="relative bg-brand text-white rounded-[28px] p-6 flex flex-col overflow-hidden">
                            <span aria-hidden="true" className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-brand-mid" />
                            <div className="relative flex items-center justify-between"><h3 className="m-0 text-[18px] font-extrabold">Pro</h3><span className="px-2.5 py-1 rounded-full bg-lime-200 text-night text-[11px] font-extrabold inline-flex items-center gap-1"><Star size={11} className="fill-current" />Most chosen</span></div>
                            <p className="relative mt-3 mb-0 text-[38px] font-extrabold tracking-[-0.03em]">{formatAmount(25)}<span className="text-[14px] font-semibold text-[#D9CCFF]"> / month</span></p>
                            <p className="relative m-0 text-[13px] text-[#E4DAFF]">Full monthly access for dedicated self-paced learners.</p>
                            <ul className="relative mt-5 mb-6 p-0 list-none space-y-2.5 text-[14px] flex-1">
                                <li className="flex gap-2.5">{planTick(true)}All Pro and free courses</li>
                                <li className="flex gap-2.5">{planTick(true)}Live cohorts with feedback</li>
                                <li className="flex gap-2.5">{planTick(true)}Resources and exercises</li>
                                <li className="flex gap-2.5">{planTick(true)}Verified certificates</li>
                            </ul>
                            <button onClick={start} className="press relative h-12 rounded-[14px] bg-white text-brand text-[14px] font-extrabold inline-flex items-center justify-center gap-1.5">Choose Pro <ArrowRight size={15} /></button>
                        </div>
                        <div className="relative bg-night text-white rounded-[28px] p-6 flex flex-col overflow-hidden">
                            <span aria-hidden="true" className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-night-3" />
                            <div className="relative flex items-center justify-between"><h3 className="m-0 text-[18px] font-extrabold">Premium</h3><span className="px-2.5 py-1 rounded-full bg-night-3 text-lime-200 text-[11px] font-extrabold inline-flex items-center gap-1"><Sparkles size={11} />Lifetime</span></div>
                            <p className="relative mt-3 mb-0 text-[38px] font-extrabold tracking-[-0.03em]">{formatAmount(150)}<span className="text-[14px] font-semibold text-[#C9C3E6]"> one-time</span></p>
                            <p className="relative m-0 text-[13px] text-[#C9C3E6]">One payment, lifetime access to all Pro and free courses.</p>
                            <ul className="relative mt-5 mb-6 p-0 list-none space-y-2.5 text-[14px] flex-1">
                                <li className="flex gap-2.5">{planTick(true)}Lifetime access, no renewals</li>
                                <li className="flex gap-2.5">{planTick(true)}All current and future Pro courses</li>
                                <li className="flex gap-2.5">{planTick(true)}1-on-1 mentorship and live Q&A</li>
                                <li className="flex gap-2.5">{planTick(true)}Portfolio review and career guidance</li>
                            </ul>
                            <button onClick={start} className="press relative h-12 rounded-[14px] bg-lime-200 text-night text-[14px] font-extrabold inline-flex items-center justify-center gap-1.5">Get lifetime access <ArrowRight size={15} /></button>
                        </div>
                        <div className="bg-white dark:bg-night-2 rounded-[28px] p-6 flex flex-col">
                            <div className="flex items-center justify-between"><h3 className="m-0 text-[18px] font-extrabold">Corporate</h3><span className="w-8 h-8 rounded-[10px] bg-brand-soft dark:bg-night-3 text-brand inline-flex items-center justify-center"><Building2 size={16} /></span></div>
                            <p className="mt-3 mb-0 text-[38px] font-extrabold tracking-[-0.03em]"><span className="text-[13px] font-semibold text-[#6B6680]">From </span>{formatAmount(15)}<span className="text-[14px] font-semibold text-[#6B6680]"> / seat</span></p>
                            <p className="m-0 text-[13px] text-[#6B6680] dark:text-slate-400">10–49 seats {formatAmount(20)} · 50+ seats {formatAmount(15)}</p>
                            <ul className="mt-5 mb-6 p-0 list-none space-y-2.5 text-[14px] flex-1">
                                <li className="flex gap-2.5">{planTick()}Dedicated team seats</li>
                                <li className="flex gap-2.5">{planTick()}Company branding and logo</li>
                                <li className="flex gap-2.5">{planTick()}Email invitations</li>
                                <li className="flex gap-2.5">{planTick()}Live team progress</li>
                            </ul>
                            <button onClick={() => { window.location.href = '/corporate/setup'; }} className="press h-12 rounded-[14px] bg-brand text-white text-[14px] font-extrabold">Set up a corporate plan</button>
                            <button onClick={() => setShowInquiryModal(true)} className="mt-2 h-9 text-[13px] font-bold text-brand dark:text-violet-300 hover:underline">Request a quote</button>
                        </div>
                    </div>
                    <p className="mt-3 mb-0 text-[13px] text-[#6B6680] dark:text-slate-400 inline-flex items-center gap-1.5"><TrendingUp size={14} />Shilling prices use the live exchange rate when you pay: $1 = {getExchangeRate().toLocaleString()} UGX.</p>
                </section>

                {/* BUSINESS BANNER */}
                <section className="relative overflow-hidden rounded-[32px] bg-brand-soft dark:bg-night-2 px-6 sm:px-12 py-9 flex flex-wrap items-center justify-between gap-5">
                    <div className="max-w-[560px]">
                        <p className="m-0 text-[13px] font-extrabold tracking-[0.14em] uppercase text-brand dark:text-violet-300">For organisations</p>
                        <h2 className="mt-2 mb-0 text-[28px] sm:text-[34px] font-extrabold tracking-[-0.03em] leading-tight text-brand-ink dark:text-white">Train your whole team in AI.</h2>
                        <p className="mt-2 mb-0 text-[15px] text-[#4A3B7A] dark:text-slate-300">Branded seats, email invites and a dashboard to follow everyone's progress.</p>
                    </div>
                    <button onClick={() => setShowInquiryModal(true)} className="press h-[52px] px-6 rounded-full bg-brand text-white text-[15px] font-extrabold inline-flex items-center gap-2"><Building2 size={17} />Request a quote</button>
                </section>

                {/* FAQ */}
                <section id="faq" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6">
                    <div>
                        <p className="m-0 text-[13px] font-extrabold tracking-[0.14em] uppercase text-brand dark:text-violet-300">Questions</p>
                        <h2 className="mt-2 mb-0 text-[30px] sm:text-[40px] font-extrabold tracking-[-0.03em] leading-tight">Good to know</h2>
                        <p className="mt-2 mb-0 text-[15px] text-[#6B6680] dark:text-slate-400">Still unsure? Ask under any lesson once you join.</p>
                    </div>
                    <div className="flex flex-col gap-2.5">
                        {faq.map(f => (
                            <details key={f.q} className="faq group bg-white dark:bg-night-2 rounded-[20px] px-5">
                                <summary className="list-none cursor-pointer min-h-[60px] flex items-center justify-between gap-4 text-[16px] font-extrabold">
                                    {f.q}
                                    <span className="w-8 h-8 shrink-0 rounded-full bg-brand-soft dark:bg-night-3 text-brand inline-flex items-center justify-center transition-transform group-open:rotate-45"><Plus size={16} /></span>
                                </summary>
                                <p className="mt-0 mb-5 text-[15px] leading-relaxed text-[#6B6680] dark:text-slate-400">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-lime-200 text-night px-6 sm:px-12 py-10 flex flex-wrap items-center justify-between gap-5">
                    <div>
                        <h2 className="m-0 text-[30px] sm:text-[40px] font-extrabold tracking-[-0.03em] leading-tight">Your first lesson takes 5 minutes.</h2>
                        <p className="mt-2 mb-0 text-[16px] font-semibold text-lime-900">Watch the welcome video today, free, on any phone.</p>
                    </div>
                    <Link to="/free/ai-fundamentals" className="press inline-flex items-center gap-2.5 h-14 pl-6 pr-2 rounded-full bg-night text-white text-[16px] font-extrabold no-underline">
                        Study AI for free
                        <span className="w-10 h-10 rounded-full bg-lime-200 text-night inline-flex items-center justify-center"><ArrowRight size={18} /></span>
                    </Link>
                </section>
            </main>

            {showInquiryModal && (
                <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="inq-title">
                    <div className="fixed inset-0 bg-night/60 backdrop-blur-sm" onClick={() => setShowInquiryModal(false)} />
                    <div className="bg-white dark:bg-night-2 w-full sm:max-w-md rounded-t-[28px] sm:rounded-[28px] p-6 sm:p-7 shadow-2xl relative z-10 text-ink dark:text-white">
                        <button type="button" onClick={() => setShowInquiryModal(false)} aria-label="Close" className="press absolute top-4 right-4 w-10 h-10 rounded-[12px] bg-panel dark:bg-night-3 inline-flex items-center justify-center"><X size={18} /></button>
                        <span className="w-12 h-12 rounded-[15px] bg-brand-soft text-brand inline-flex items-center justify-center"><Building2 size={22} /></span>
                        <h3 id="inq-title" className="mt-4 mb-0 text-[22px] font-extrabold tracking-[-0.02em]">Request a business quote</h3>
                        <p className="mt-1 mb-5 text-[13px] text-[#6B6680] dark:text-slate-400">Send your details for custom pricing and team seats.</p>
                        <form onSubmit={handleSendInquiry} className="space-y-3.5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <label className="block">
                                    <span className="block text-[13px] font-bold mb-1.5">Your name</span>
                                    <input type="text" required value={inquiryName} onChange={(e) => setInquiryName(e.target.value)} autoComplete="name" className="w-full h-12 px-3.5 bg-panel dark:bg-night-3 rounded-[14px] text-[15px] outline-none focus:ring-2 focus:ring-brand" />
                                </label>
                                <label className="block">
                                    <span className="block text-[13px] font-bold mb-1.5">Email address</span>
                                    <input type="email" required value={inquiryEmail} onChange={(e) => setInquiryEmail(e.target.value)} autoComplete="email" className="w-full h-12 px-3.5 bg-panel dark:bg-night-3 rounded-[14px] text-[15px] outline-none focus:ring-2 focus:ring-brand" />
                                </label>
                            </div>
                            <label className="block">
                                <span className="block text-[13px] font-bold mb-1.5">Message (optional)</span>
                                <textarea value={inquiryMessage} onChange={(e) => setInquiryMessage(e.target.value)} rows={3} placeholder="How many people, and anything you need" className="w-full p-3.5 bg-panel dark:bg-night-3 rounded-[14px] text-[15px] outline-none focus:ring-2 focus:ring-brand placeholder-[#9A94AE]" />
                            </label>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowInquiryModal(false)} className="press flex-1 h-12 rounded-[14px] bg-panel dark:bg-night-3 text-[14px] font-bold">Cancel</button>
                                <button type="submit" disabled={isInquirySubmitting} className="press flex-1 h-12 rounded-[14px] bg-brand text-white text-[14px] font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-60">
                                    {isInquirySubmitting ? <><Loader size={14} className="animate-spin" />Sending...</> : 'Send request'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-10">
                <div className="rounded-[28px] bg-white dark:bg-night-2 px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <img src="/schoolofai-logo.png" alt="Welile School of AI" className="h-11 object-contain" />
                    <div className="flex flex-wrap gap-x-6 gap-y-2 items-center justify-center text-[14px]">
                        {COURSE_DEFS.map(d => <Link key={d.slug} to={`/free/${d.slug}`} className="font-bold text-ink dark:text-white no-underline hover:text-brand">{d.COURSE.short}</Link>)}
                        <span className="text-[#6B6680] dark:text-slate-400">© {new Date().getFullYear()} Welile School of AI. All rights reserved.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
