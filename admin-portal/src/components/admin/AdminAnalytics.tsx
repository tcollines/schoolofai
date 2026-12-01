import React, { useCallback, useEffect, useState } from 'react';
import {
    ArrowUpRight, Award, BarChart3, Check, Clock, Copy, Download, ExternalLink,
    Globe, Info, Loader2, MapPin, Monitor, MousePointerClick, RefreshCw,
    Repeat, Smartphone, Tablet, TrendingUp, Users
} from 'lucide-react';
import { saveBlob, textToPdfBlob } from '../../lib/pdfDownload';
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { supabaseClient } from '../../lib/supabaseClient';
import AdminAuthPrompt, { MissingDbNotice } from './AdminAuthPrompt';
import Pagination, { PagedList, usePaged } from './Pagination';
import { Collapsible, DetailGrid, RecordRow } from './Compact';

interface SiteAnalytics {
    tracking_since?: string;
    history_since?: string;
    overview: {
        total_visits: number;
        web_visits: number;
        app_visits: number;
        total_page_views: number;
        live_page_views?: number;
        unique_visitors: number;
        returning_visitors: number;
        returning_rate_pct: number;
        avg_visits_per_visitor: number;
        avg_views_per_visit: number;
        signed_in_visitors: number;
        guest_visitors?: number;
        website_visitors: number;
        app_visitors: number;
        app_launches: number;
        total_clicks: number;
        welile_tech_clicks: number;
        welile_tech_unique: number;
        whatsapp_clicks: number;
        live_link_clicks: number;
        live_link_unique: number;
        cta_clicks: number;
        hist_app_installed: number;
        hist_app_opened: number;
        hist_referral_clicks: number;
        total_sessions?: number;
    };
    pitch?: {
        total_accounts: number;
        agent_registrations: number;
        registered_people?: number;
        outreach_invites: number;
        enrolled_learners: number;
        active_7d: number;
        active_30d: number;
        lessons_completed: number;
        quiz_attempts: number;
        certificates_issued: number;
        total_app_installs: number;
        locations_count: number;
        mobile_share_pct: number;
    };
    repeat_frequency?: { bucket: string; people: number }[];
    top_locations?: { location: string; people: number }[];
    devices: Record<string, number>;
    daily: { day: string; iso: string; visits: number; views: number; visitors: number; app_views: number; clicks: number; welile_clicks: number }[];
    top_pages: { path: string; views: number; unique_visitors: number; app_views: number }[];
    outbound_links: { label: string; target_url: string; category: string; clicks: number; unique_visitors: number }[];
    top_ctas: { label: string; category: string; path: string; clicks: number; unique_visitors: number }[];
    referrers: { referrer: string; visits: number; unique_visitors: number }[];
    recent_clicks: {
        id: string | number;
        created_at: string;
        event_type: string;
        label: string | null;
        category: string | null;
        target_url: string | null;
        path: string | null;
        source: string | null;
        is_app: boolean;
        device_type: string | null;
        user_name: string | null;
    }[];
}

const card = 'bg-white dark:bg-night-2 rounded-[22px]';
const isMissingFn = (m: string) => /schema cache|does not exist|could not find the function/i.test(m);
const isAuthError = (m: string) => /row-level security|permission denied|not authorized/i.test(m);

const CATEGORY_BADGES: Record<string, string> = {
    welile_tech: 'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-300',
    whatsapp: 'bg-mint-soft text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    live_class: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
    calendar: 'bg-brand-soft text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
    install: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    cta: 'bg-brand-soft text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
    external: 'bg-stone-100 text-stone-700 dark:bg-slate-800 dark:text-slate-300',
};

const fmtTime = (iso: string) =>
    new Date(iso).toLocaleString('en-GB', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Africa/Kampala',
    });

function PagedRows<T>({ rows, render }: { rows: T[]; render: (row: T, i: number) => React.ReactNode }) {
    const paged = usePaged(rows);
    return (
        <div ref={paged.topRef}>
            <div className="flex flex-col gap-2">
                {paged.rows.map((r, i) => render(r, paged.from - 1 + i))}
            </div>
            <Pagination paged={paged} />
        </div>
    );
}

const AdminAnalytics: React.FC = () => {
    const [days, setDays] = useState<number | null>(null); // Default to All Time for full pitch numbers
    // Custom range: Kampala calendar days, both ends included. While it is set it replaces the 24h / 7 / 30 / all-time choice.
    const todayEat = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Kampala' });
    const [range, setRange] = useState<{ from: string; to: string } | null>(null);
    const [pickerOpen, setPickerOpen] = useState(false);
    const [draftFrom, setDraftFrom] = useState('');
    const [draftTo, setDraftTo] = useState('');
    const draftOk = !!draftFrom && !!draftTo && draftFrom <= draftTo && draftTo <= todayEat;
    const hourly = range ? range.from === range.to : days === 1;
    const [data, setData] = useState<SiteAnalytics | null>(null);
    const [loading, setLoading] = useState(true);
    const [needsAuth, setNeedsAuth] = useState(false);
    const [missingDb, setMissingDb] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copiedPitch, setCopiedPitch] = useState(false);
    const [view, setView] = useState<'overview' | 'pages' | 'channels'>('overview');

    const load = useCallback(async () => {
        setLoading(true);
        const { data: res, error: err } = await supabaseClient.rpc('admin_site_analytics', range ? { p_days: null, p_from: range.from, p_to: range.to } : { p_days: days });
        if (err) {
            if (isMissingFn(err.message)) setMissingDb(true);
            else {
                setError(err.message);
                if (isAuthError(err.message)) setNeedsAuth(true);
            }
        } else {
            setError(null);
            setData(res as SiteAnalytics);
        }
        setLoading(false);
    }, [days, range]);

    useEffect(() => {
        void load();
        const t = window.setInterval(() => { if (!document.hidden) void load(); }, 300000);
        return () => window.clearInterval(t);
    }, [load]);

    const niceDay = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const periodLabel = range
        ? (range.from === range.to ? niceDay(range.from) : `${niceDay(range.from)} – ${niceDay(range.to)}`)
        : days === 1 ? 'Last 24 Hours' : days === 7 ? 'Last 7 Days' : days === 30 ? 'Last 30 Days' : 'All Time';

    const buildPitchSummary = (): string => {
        if (!data) return '';
        const ov = data.overview;
        const p = data.pitch;
        const topLocs = (data.top_locations || []).slice(0, 6).map(l => l.location).join(', ');
        const lines = [
            `WELILE SCHOOL OF AI — TRACTION & TRAFFIC SNAPSHOT (${periodLabel})`,
            `Generated: ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`,
            ``,
            `TRAFFIC & ENGAGEMENT`,
            `• Total Visits (incl. repeat visits): ${ov.total_visits.toLocaleString()} (${ov.avg_visits_per_visitor} visits/person)`,
            `• Total Page Views & Interactions: ${ov.total_page_views.toLocaleString()} (${ov.avg_views_per_visit} views/visit)`,
            `• Unique Visitors & Users: ${ov.unique_visitors.toLocaleString()} (${ov.returning_rate_pct}% returning visitors)`,
            `• Installed App Adoption: ${Math.max(ov.hist_app_installed, p?.total_app_installs || 0)} app installs · ${ov.app_launches} app opens`,
            `• Mobile-First Reach: ${p?.mobile_share_pct ?? 0}% Mobile`,
            ``,
            `LEARNING & DISTRIBUTION TRACTION`,
            `• People Registered: ${p?.registered_people ?? '–'} · Student Accounts: ${p?.total_accounts ?? 0} · Agent Registrations: ${p?.agent_registrations ?? 0}`,
            `• Course Enrollments: ${p?.enrolled_learners ?? 0} · Active (${range ? 'in range' : days === 1 ? 'last 24h' : '7d / 30d'}): ${range || days === 1 ? (p?.active_7d ?? 0) : `${p?.active_7d ?? 0} / ${p?.active_30d ?? 0}`}`,
            `• Lessons Completed: ${p?.lessons_completed ?? 0} · Quiz Attempts: ${p?.quiz_attempts ?? 0} · Certificates Issued: ${p?.certificates_issued ?? 0}`,
            `• Geographic Reach: ${p?.locations_count ?? 0} towns/districts${topLocs ? ` (${topLocs})` : ''}`,
            ``,
            `ECOSYSTEM & OUTBOUND REACH`,
            `• Welile Technologies (welile.com) Clicks: ${ov.welile_tech_clicks} (${ov.welile_tech_unique} unique)`,
            `• Live Class Join Clicks: ${ov.live_link_clicks} · WhatsApp Clicks: ${ov.whatsapp_clicks}`,
        ].join('\n');
        return lines;
    };

    const copyPitchSummary = async () => {
        if (!data) return;
        const lines = buildPitchSummary();
        try {
            await navigator.clipboard.writeText(lines);
            setCopiedPitch(true);
            setTimeout(() => setCopiedPitch(false), 2200);
        } catch { /* ignore */ }
    };

    // Saves the same snapshot as a PDF file straight to the device, with no print window
    const downloadPdf = () => {
        if (!data) return;
        saveBlob(textToPdfBlob(buildPitchSummary().split('\n')), `welile-traction-snapshot-${new Date().toISOString().slice(0, 10)}.pdf`);
    };

    const exportCsv = () => {
        if (!data) return;
        const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
        const rows = [
            ['Day', 'Total Visits (incl. repeat)', 'Page Views & Actions', 'Unique Visitors', 'App Views', 'Total Clicks', 'Welile Technologies Clicks'],
            ...data.daily.map(d => [d.iso, d.visits, d.views, d.visitors, d.app_views, d.clicks, d.welile_clicks]),
        ];
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(esc).join(',')).join('\n')], { type: 'text/csv' }));
        a.download = `welile-pitch-traffic-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(a.href);
    };

    const ov = data?.overview;
    const pitch = data?.pitch;
    const totalDevices = Object.values(data?.devices || {}).reduce((a, b) => a + b, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h1 className="m-0 text-[28px] font-extrabold tracking-[-0.02em] flex items-center gap-2">
                        <BarChart3 className="text-violet-600" size={24} />
                        Traffic, Repeat Visits &amp; Pitch Traction
                    </h1>
                    <p className="text-sm text-stone-500 dark:text-slate-400 mt-0.5">
                        Comprehensive traffic including multiple repeat visits per person per day, installed app usage, geographic reach, and Welile Technologies (welile.com) clicks.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 print:hidden">
                    <div className="inline-flex rounded-[12px] border border-stone-300 dark:border-slate-700 overflow-hidden text-xs font-semibold" role="group" aria-label="Time window">
                        {([[1, '24h'], [7, '7 days'], [30, '30 days'], [null, 'All time']] as [number | null, string][]).map(([d, label]) => (
                            <button
                                key={label}
                                onClick={() => { setRange(null); setPickerOpen(false); setDays(d); }}
                                aria-pressed={!range && days === d}
                                className={`px-3 py-2 ${!range && days === d ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 hover:bg-stone-50 dark:hover:bg-slate-800'}`}
                            >
                                {label}
                            </button>
                        ))}
                        <button
                            onClick={() => { setDraftFrom(range?.from || todayEat); setDraftTo(range?.to || todayEat); setPickerOpen(o => !o); }}
                            aria-pressed={!!range}
                            aria-expanded={pickerOpen}
                            className={`px-3 py-2 ${range ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 hover:bg-stone-50 dark:hover:bg-slate-800'}`}
                        >
                            {range ? periodLabel : 'Custom'}
                        </button>
                    </div>
                    {pickerOpen && (
                        <div className="w-full flex flex-wrap items-end gap-2 rounded-[14px] border border-stone-300 dark:border-slate-700 bg-white dark:bg-night-2 p-3">
                            <label className="flex flex-col text-[11px] font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">
                                From
                                <input type="date" value={draftFrom} max={todayEat} onChange={e => setDraftFrom(e.target.value)} className="mt-1 h-11 rounded-[10px] border border-stone-300 dark:border-slate-600 bg-white dark:bg-night px-3 text-[16px] font-semibold text-ink dark:text-white normal-case" />
                            </label>
                            <label className="flex flex-col text-[11px] font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">
                                To
                                <input type="date" value={draftTo} min={draftFrom || undefined} max={todayEat} onChange={e => setDraftTo(e.target.value)} className="mt-1 h-11 rounded-[10px] border border-stone-300 dark:border-slate-600 bg-white dark:bg-night px-3 text-[16px] font-semibold text-ink dark:text-white normal-case" />
                            </label>
                            <button
                                disabled={!draftOk}
                                onClick={() => { setRange({ from: draftFrom, to: draftTo }); setPickerOpen(false); }}
                                className="h-11 px-4 rounded-[10px] bg-brand text-white text-sm font-bold disabled:opacity-50"
                            >
                                Apply
                            </button>
                            <button
                                onClick={() => { const y = new Date(Date.now() - 86400000).toLocaleDateString('en-CA', { timeZone: 'Africa/Kampala' }); setRange({ from: y, to: y }); setPickerOpen(false); }}
                                className="h-11 px-3 rounded-[10px] border border-stone-300 dark:border-slate-600 text-sm font-semibold"
                            >
                                Yesterday
                            </button>
                            <button
                                onClick={() => { setRange({ from: todayEat, to: todayEat }); setPickerOpen(false); }}
                                className="h-11 px-3 rounded-[10px] border border-stone-300 dark:border-slate-600 text-sm font-semibold"
                            >
                                Today
                            </button>
                            {!draftOk && draftFrom && draftTo && <p className="m-0 w-full text-xs text-red-600">Pick an end date that is not before the start date and not in the future.</p>}
                        </div>
                    )}
                    <button
                        onClick={copyPitchSummary}
                        disabled={!data}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[12px] text-sm font-semibold border border-violet-300 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/40 disabled:opacity-50"
                    >
                        {copiedPitch ? <><Check size={15} /> Pitch Summary Copied!</> : <><Copy size={15} /> Copy Pitch Summary</>}
                    </button>
                    <button
                        onClick={downloadPdf}
                        disabled={!data}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[12px] text-sm font-medium bg-white dark:bg-night-2 hover:bg-stone-50 dark:hover:bg-slate-800 disabled:opacity-50"
                    >
                        <Download size={15} /> Download PDF
                    </button>
                    <button
                        onClick={exportCsv}
                        disabled={!data}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[12px] text-sm font-medium bg-white dark:bg-night-2 hover:bg-stone-50 dark:hover:bg-slate-800 disabled:opacity-50"
                    >
                        <Download size={15} /> Download CSV
                    </button>
                    <button
                        onClick={() => void load()}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[12px] text-sm font-semibold bg-brand hover:bg-brand-mid text-white"
                    >
                        <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Refresh
                    </button>
                </div>
            </div>

            {missingDb && <MissingDbNotice />}
            {needsAuth && <AdminAuthPrompt onSignedIn={() => { setNeedsAuth(false); setError(null); void load(); }} />}
            {error && !missingDb && <p role="alert" className="text-sm text-red-600">{error}</p>}
            {!data && loading && !error && (
                <div className="flex items-center gap-2 text-stone-500">
                    <Loader2 className="animate-spin" size={18} /> Loading comprehensive traffic analytics...
                </div>
            )}

            {data && ov && (
                <>
                    {/* Three simple views, so each one fits on about two screens */}
                    <div className="inline-flex w-full sm:w-auto rounded-[14px] border border-stone-300 dark:border-slate-700 overflow-hidden text-sm font-bold print:hidden" role="tablist" aria-label="Traffic view">
                        {([['overview', 'Overview'], ['pages', 'Pages and clicks'], ['channels', 'Channels and places']] as ['overview' | 'pages' | 'channels', string][]).map(([id, label]) => (
                            <button key={id} role="tab" aria-selected={view === id} onClick={() => setView(id)} className={`flex-1 sm:flex-none min-h-[48px] px-4 ${view === id ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 hover:bg-stone-50 dark:hover:bg-slate-800'}`}>{label}</button>
                        ))}
                    </div>

                    {view === 'overview' && (
                        <>
                    {/* Executive Pitch Highlights Banner */}
                    {pitch && (
                        <div className="rounded-[22px] bg-gradient-to-r from-violet-700 via-brand to-brand text-white p-5 shadow-md">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-violet-200">Welile School of AI · Pitch Traction Highlights ({periodLabel})</p>
                                    <h2 className="text-lg font-bold mt-0.5">Comprehensive Traffic, Retention &amp; Market Reach</h2>
                                </div>
                                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15 backdrop-blur">
                                    Data since {data.history_since || '27 Oct 2026'}
                                </span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                                <div className="rounded-[14px] bg-white/10 backdrop-blur p-3">
                                    <p className="text-[11px] uppercase tracking-wide text-violet-200 font-semibold">Total Visits</p>
                                    <p className="text-2xl font-extrabold mt-1">{ov.total_visits.toLocaleString()}</p>
                                    <p className="text-[11px] text-violet-100 mt-0.5">{ov.avg_visits_per_visitor}x visits/person</p>
                                </div>
                                <div className="rounded-[14px] bg-white/10 backdrop-blur p-3">
                                    <p className="text-[11px] uppercase tracking-wide text-violet-200 font-semibold">Views &amp; Actions</p>
                                    <p className="text-2xl font-extrabold mt-1">{ov.total_page_views.toLocaleString()}</p>
                                    <p className="text-[11px] text-violet-100 mt-0.5">{ov.avg_views_per_visit} per visit</p>
                                </div>
                                <div className="rounded-[14px] bg-white/10 backdrop-blur p-3">
                                    <p className="text-[11px] uppercase tracking-wide text-violet-200 font-semibold">Return Rate</p>
                                    <p className="text-2xl font-extrabold mt-1">{ov.returning_rate_pct}%</p>
                                    <p className="text-[11px] text-violet-100 mt-0.5">{ov.returning_visitors} repeat visitors</p>
                                </div>
                                <div className="rounded-[14px] bg-white/10 backdrop-blur p-3">
                                    <p className="text-[11px] uppercase tracking-wide text-violet-200 font-semibold">Mobile-First</p>
                                    <p className="text-2xl font-extrabold mt-1">{pitch.mobile_share_pct}%</p>
                                    <p className="text-[11px] text-violet-100 mt-0.5">{pitch.total_app_installs} installed app</p>
                                </div>
                                <div className="rounded-[14px] bg-white/10 backdrop-blur p-3">
                                    <p className="text-[11px] uppercase tracking-wide text-violet-200 font-semibold">Locations</p>
                                    <p className="text-2xl font-extrabold mt-1">{pitch.locations_count}+</p>
                                    <p className="text-[11px] text-violet-100 mt-0.5">towns &amp; districts</p>
                                </div>
                                <div className="rounded-[14px] bg-white/10 backdrop-blur p-3">
                                    <p className="text-[11px] uppercase tracking-wide text-violet-200 font-semibold">People registered</p>
                                    <p className="text-2xl font-extrabold mt-1">{pitch.registered_people ?? (pitch.total_accounts + pitch.agent_registrations)}</p>
                                    <p className="text-[11px] text-violet-100 mt-0.5">{pitch.enrolled_learners} enrolled · {pitch.certificates_issued} cert</p>
                                </div>
                            </div>
                        </div>
                    )}

                            <Collapsible title="How visits are counted" summary="Repeat visits and tracking dates">
                                <p className="m-0 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
                                    <strong>Repeat Visits Counted:</strong> Every page load, app reopen, and return visit counts as a visit (if one person opens the site or app 100 times in a day, all 100 visits are recorded). Historical visits, sessions, and mobile/desktop devices span back to <strong>{data.history_since || '27 Oct 2026'}</strong>; live anonymous page views and outbound clicks (including <strong>Welile Technologies / welile.com</strong>) are tracked live from <strong>19 Nov 2026</strong> onward.
                                </p>
                            </Collapsible>
                    {/* Primary 4 Traffic KPI Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        <div className={`${card} p-4`}>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-slate-400">Total Visits (Incl. Repeat)</span>
                                <span className="w-8 h-8 rounded-[12px] flex items-center justify-center text-violet-600 bg-violet-50 dark:bg-violet-950/40">
                                    <Repeat size={16} />
                                </span>
                            </div>
                            <p className="text-3xl font-extrabold mt-2">{ov.total_visits.toLocaleString()}</p>
                            <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                                <b>{ov.web_visits}</b> web · <b>{ov.app_visits}</b> app · {ov.avg_visits_per_visitor}x / person
                            </p>
                        </div>

                        <div className={`${card} p-4`}>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-slate-400">Unique Visitors</span>
                                <span className="w-8 h-8 rounded-[12px] flex items-center justify-center text-brand bg-brand-soft dark:bg-blue-950/40">
                                    <Users size={16} />
                                </span>
                            </div>
                            <p className="text-3xl font-extrabold mt-2">{ov.unique_visitors.toLocaleString()}</p>
                            <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                                <b>{ov.returning_visitors}</b> came back 2+ times ({ov.returning_rate_pct}%)
                            </p>
                        </div>

                        <div className={`${card} p-4 ring-1 ring-violet-200 dark:ring-violet-900/60`}>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wide text-violet-700 dark:text-violet-300">Welile Tech (welile.com)</span>
                                <span className="w-8 h-8 rounded-[12px] flex items-center justify-center text-violet-700 bg-violet-100 dark:bg-violet-950/60">
                                    <ArrowUpRight size={16} />
                                </span>
                            </div>
                            <p className="text-3xl font-extrabold mt-2 text-violet-700 dark:text-violet-300">{ov.welile_tech_clicks}</p>
                            <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                                <b>{ov.welile_tech_unique}</b> unique {ov.welile_tech_unique === 1 ? 'person' : 'people'} checked out welile.com
                            </p>
                        </div>

                        <div className={`${card} p-4`}>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-slate-400">Tracked Clicks &amp; App</span>
                                <span className="w-8 h-8 rounded-[12px] flex items-center justify-center text-mint bg-mint-soft dark:bg-emerald-950/40">
                                    <MousePointerClick size={16} />
                                </span>
                            </div>
                            <p className="text-3xl font-extrabold mt-2">{ov.total_clicks.toLocaleString()}</p>
                            <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                                {ov.live_link_clicks} live · {ov.whatsapp_clicks} WhatsApp · {ov.app_launches} app opens
                            </p>
                        </div>
                    </div>

                    {/* Daily Comprehensive Traffic Chart + Repeat-Visit Frequency & Devices */}
                    <div className="grid xl:grid-cols-3 gap-4">
                        <div className={`${card} p-5 xl:col-span-2`}>
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <div>
                                    <h2 className="m-0 text-[16px] font-extrabold flex items-center gap-2">
                                        <TrendingUp size={17} className="text-violet-600" />
                                        {hourly ? 'Hourly' : 'Daily'} Total Visits, Page Views &amp; Unique Visitors
                                    </h2>
                                    <p className="text-xs text-stone-500 dark:text-slate-400">
                                        {hourly
                                            ? (range ? 'The chosen day, hour by hour (EAT): repeat visits alongside unique visitors across the website & installed app.' : 'The last 24 hours, hour by hour (EAT): repeat visits alongside unique visitors across the website & installed app.')
                                            : 'Shows repeat visit volume alongside unique daily visitors across website & installed app (EAT).'}
                                    </p>
                                </div>
                            </div>
                            <div className="h-72">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data.daily} margin={{ left: -12, right: 10 }}>
                                        <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
                                        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                                        <Tooltip />
                                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                                        <Area type="monotone" dataKey="views" name="Page Views & Actions" stroke="#7c3aed" fill="#ddd6fe" />
                                        <Area type="monotone" dataKey="visits" name="Total Visits (incl. repeat)" stroke="#0284c7" fill="#bae6fd" />
                                        <Area type="monotone" dataKey="visitors" name="Unique Visitors" stroke="#10b981" fill="#a7f3d0" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className={`${card} p-5 space-y-5`}>
                            {/* Repeat Visit Frequency */}
                            <div>
                                <h2 className="font-bold flex items-center gap-1.5">
                                    <Repeat size={16} className="text-violet-600" /> Repeat Visit Depth
                                </h2>
                                <p className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                                    How frequently visitors return to Welile School of AI.
                                </p>
                                <div className="mt-3 space-y-2.5">
                                    {(data.repeat_frequency || []).map(b => {
                                        const maxB = Math.max(1, ...(data.repeat_frequency || []).map(x => x.people));
                                        return (
                                            <div key={b.bucket}>
                                                <div className="flex justify-between text-xs">
                                                    <span className="font-medium text-stone-700 dark:text-slate-300">{b.bucket}</span>
                                                    <span className="font-bold">{b.people} {b.people === 1 ? 'person' : 'people'}</span>
                                                </div>
                                                <div className="h-2 rounded-full bg-stone-100 dark:bg-slate-800 mt-1">
                                                    <div className="h-2 rounded-full bg-violet-500" style={{ width: `${Math.min(100, (b.people / maxB) * 100)}%` }} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Devices Split */}
                            <div className="border-t border-stone-100 dark:border-slate-800 pt-4">
                                <h3 className="text-xs font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">Device Mix</h3>
                                <div className="grid grid-cols-3 gap-2 mt-2.5 text-center">
                                    {[
                                        { key: 'mobile', label: 'Mobile', icon: Smartphone },
                                        { key: 'desktop', label: 'Desktop', icon: Monitor },
                                        { key: 'tablet', label: 'Tablet', icon: Tablet },
                                    ].map(d => {
                                        const cnt = data.devices[d.key] || 0;
                                        const pct = totalDevices > 0 ? Math.round((cnt / totalDevices) * 100) : 0;
                                        return (
                                            <div key={d.key} className="rounded-[14px] bg-stone-50 dark:bg-slate-800/60 p-2.5">
                                                <d.icon size={15} className="mx-auto text-violet-600" />
                                                <p className="text-lg font-extrabold mt-1">{cnt}</p>
                                                <p className="text-[11px] text-stone-500">{d.label} ({pct}%)</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                            {pitch && (
                                <Collapsible title="Product and learning traction" summary="All-time proof points for decks, grants and partners">
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                                    {[
                                        { label: 'People Registered (first time)', value: pitch.registered_people ?? '–' },
                                        { label: 'Student Accounts', value: pitch.total_accounts },
                                        { label: 'Agent Registrations', value: pitch.agent_registrations },
                                        { label: 'Enrolled Learners', value: pitch.enrolled_learners },
                                        { label: range ? 'Active (in range)' : days === 1 ? 'Active (last 24h)' : 'Active (7d / 30d)', value: range || days === 1 ? `${pitch.active_7d}` : `${pitch.active_7d} / ${pitch.active_30d}` },
                                        { label: 'Lessons Completed', value: pitch.lessons_completed },
                                        { label: 'Quiz Attempts', value: pitch.quiz_attempts },
                                        { label: 'App Installs (PWA)', value: pitch.total_app_installs },
                                        { label: 'Certificates Issued', value: pitch.certificates_issued },
                                        { label: 'Outreach Invites', value: pitch.outreach_invites },
                                    ].map(item => (
                                        <div key={item.label} className="rounded-[14px] bg-stone-50 dark:bg-slate-800/60 p-3">
                                            <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-slate-400">{item.label}</p>
                                            <p className="text-2xl font-extrabold mt-1 text-stone-900 dark:text-white">{item.value}</p>
                                        </div>
                                    ))}
                                </div>
                                </Collapsible>
                            )}
                        </>
                    )}

                    {view === 'pages' && (
                        <>
                            <Collapsible title="Most visited pages" summary="Total views and unique visitors per page" defaultOpen>
                                {data.top_pages.length === 0 ? (
                                    <p className="m-0 text-sm text-stone-500">No page views recorded in this period yet.</p>
                                ) : (
                                    <PagedRows rows={data.top_pages} render={p => (
                                        <RecordRow key={p.path} title={<span className="font-mono text-sm">{p.path}</span>} value={p.views} valueLabel="Views"
                                            more={<DetailGrid items={[
                                                { label: 'Unique visitors', value: p.unique_visitors },
                                                { label: 'Average per person', value: `${p.unique_visitors > 0 ? (p.views / p.unique_visitors).toFixed(1) : '1.0'}x` },
                                                { label: 'In the installed app', value: p.app_views },
                                            ]} />} />
                                    )} />
                                )}
                            </Collapsible>
                            <Collapsible title="Top buttons and CTAs clicked" summary={`${data.top_ctas.length} buttons`}>
                                {data.top_ctas.length === 0 ? (
                                    <p className="m-0 text-sm text-stone-500">No button clicks recorded in this period yet.</p>
                                ) : (
                                    <PagedRows rows={data.top_ctas} render={(c, i) => (
                                        <RecordRow key={`${c.label}-${i}`} title={c.label} sub={c.path} value={c.clicks} valueLabel="Clicks"
                                            more={<DetailGrid items={[{ label: 'Button / action', value: c.label }, { label: 'On page', value: c.path }, { label: 'Clicks', value: c.clicks }, { label: 'Unique visitors', value: c.unique_visitors }]} />} />
                                    )} />
                                )}
                            </Collapsible>
                            <Collapsible title="Outbound and external links clicked" summary="welile.com, WhatsApp, Google Meet and calendars">
                                {data.outbound_links.length === 0 ? (
                                    <p className="m-0 text-sm text-stone-500">No external link clicks recorded in this period yet. Live capture is active.</p>
                                ) : (
                                    <PagedRows rows={data.outbound_links} render={(o, i) => (
                                        <RecordRow key={`${o.target_url}-${i}`} title={o.label}
                                            chip={<span className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${CATEGORY_BADGES[o.category] || CATEGORY_BADGES.external}`}>{o.category === 'welile_tech' ? 'Welile Tech' : o.category.replace('_', ' ')}</span>}
                                            value={o.clicks} valueLabel="Clicks"
                                            more={<DetailGrid cols={1} items={[{ label: 'Destination', value: o.target_url }, { label: 'Type', value: o.category === 'welile_tech' ? 'Welile Tech' : o.category.replace('_', ' ') }, { label: 'Clicks', value: o.clicks }, { label: 'Unique visitors', value: o.unique_visitors }]} />} />
                                    )} />
                                )}
                            </Collapsible>
                            <Collapsible title="Recent activity" summary="Welile Tech clicks, app opens and live joins">
                                {data.recent_clicks.length === 0 ? (
                                    <p className="m-0 text-sm text-stone-500">Recent link clicks, app opens, and live joins appear here in real time.</p>
                                ) : (
                                    <PagedRows rows={data.recent_clicks} render={e => (
                                        <RecordRow key={e.id} title={e.label || e.event_type} sub={`${fmtTime(e.created_at)} · ${e.user_name || 'Guest visitor'}`}
                                            chip={<span className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${CATEGORY_BADGES[e.category || ''] || CATEGORY_BADGES.external}`}>{e.category === 'welile_tech' ? 'Welile Tech' : (e.category || e.event_type).replace('_', ' ')}</span>}
                                            more={<DetailGrid cols={1} items={[
                                                { label: 'Time (EAT)', value: fmtTime(e.created_at) },
                                                { label: 'Action / destination', value: e.target_url ? `${e.label || e.event_type} · ${e.target_url}` : (e.label || e.event_type) },
                                                { label: 'Type', value: e.category === 'welile_tech' ? 'Welile Tech' : (e.category || e.event_type).replace('_', ' ') },
                                                { label: 'Person', value: e.user_name || 'Guest visitor' },
                                                { label: 'Platform', value: `${e.is_app ? 'Installed App' : 'Website'} · ${e.device_type || 'web'}` },
                                                { label: 'Source', value: e.source || '—' },
                                            ]} />} />
                                    )} />
                                )}
                            </Collapsible>
                        </>
                    )}

                    {view === 'channels' && (
                        <>
                            <Collapsible title="Traffic channels and referrers" summary={`${data.referrers.length} channels`} defaultOpen>
                                {data.referrers.length === 0 ? (
                                    <p className="m-0 text-sm text-stone-500">No referrer data yet.</p>
                                ) : (
                                    <PagedRows rows={data.referrers} render={r => (
                                        <RecordRow key={r.referrer} title={r.referrer} value={r.visits} valueLabel="Visits"
                                            more={<DetailGrid items={[{ label: 'Total visits', value: r.visits }, { label: 'Unique visitors', value: r.unique_visitors }]} />} />
                                    )} />
                                )}
                            </Collapsible>
                            {pitch && (
                                <Collapsible title={`Geographic reach (${pitch.locations_count} towns and districts)`} summary="Where students and registrants join from">
                                    {(data.top_locations || []).length === 0 ? (
                                        <p className="m-0 text-sm text-stone-500">No location records yet.</p>
                                    ) : (
                                        <PagedList items={data.top_locations || []} className="space-y-2">
                                            {l => {
                                                const maxL = Math.max(1, ...(data.top_locations || []).map(x => x.people));
                                                return (
                                                    <div key={l.location} className="flex items-center gap-3 text-xs">
                                                        <span className="w-32 truncate font-medium text-stone-700 dark:text-slate-200">{l.location}</span>
                                                        <div className="flex-1 h-2 rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                                                            <div className="h-full rounded-full bg-violet-500" style={{ width: `${Math.min(100, (l.people / maxL) * 100)}%` }} />
                                                        </div>
                                                        <span className="w-8 text-right font-bold">{l.people}</span>
                                                    </div>
                                                );
                                            }}
                                        </PagedList>
                                    )}
                                </Collapsible>
                            )}
                        </>
                    )}
                </>
            )}
        </div>
    );
};

export default AdminAnalytics;
