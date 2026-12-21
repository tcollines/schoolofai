// The numbers report (CEO, COO and Marketing desks): the lines of the COO's Monday report for a day, week, month or
// any period, the period before beside each line,
// last week, the HQ numbers typed in on the desk, and the Excel in the outreach template's colours.
// Numbers come from the database functions report_numbers / report_numbers_rows
// (supabase/migrations/20261221090000_weekly_numbers_report.sql). Kampala days; weeks run Monday to Sunday.

import { supabaseClient } from './supabaseClient';
import { buildOutreachWorkbook } from './outreachTemplate';

export interface HqStats {
    weeks: number;
    week_start: string | null;
    vibe_coding_lessons: number | null;
    ai_fundamentals_lessons: number | null;
    google_call_lessons: number | null;
    google_call_attendees: number | null;
    other_lessons: number | null;
    other_lessons_note: string | null;
    hq_attendees: number | null;
    hq_certificates: number | null;
    note: string | null;
    updated_at: string;
}

export interface WeekNumbers {
    from: string; to: string;
    portal: number; agents: number; agents_paper: number; agents_direct: number; agent_links: number;
    agent_links_account: number; agent_links_no_account: number; personal: number; new_people: number;
    online: number; physical: number;
    accounts: number; enrolments: number;
    courses: Partial<Record<'ai_fundamentals' | 'beyond_class' | 'gemini' | 'advanced_vibe' | 'vibe' | 'general' | 'other', number>>;
    students_studying: number; lectures_completed: number; minutes_watched: number; quizzes: number; certificates: number;
    views: number; unique_visitors: number; came_back: number; welile_tech: number;
    outreach_people: number; outreach_new: number; scans: number; scan_photos: number;
    hq: HqStats | null;
    hq_attendance_recorded: number;
    certs_online: number; certs_exam: number; certs_by_course: Record<string, number>;
    finals: number; finals_passed: number; public_exams: number; public_exams_passed: number;
    live_classes: number; ratings: number; rating_avg: number | null; questions: number; outreach_requests: number;
    hq_enquiries: number; hq_enrolled: number; hq_graduated: number;
    /** Requisitions: only for the CEO and COO desks (null on Marketing). */
    req: { raised: number; raised_ugx: number; approved: number; approved_ugx: number; paid: number; paid_ugx: number;
           declined: number; open_now: number } | null;
}

export interface WeeklyReport {
    from: string; to: string; complete: boolean;
    this: WeekNumbers; last: WeekNumbers;
    can_edit_hq: boolean; read_at: string;
}

export type Line =
    | { kind: 'section'; label: string; show?: (r: WeeklyReport) => boolean }
    | { kind: 'line'; label: string; show?: (r: WeeklyReport) => boolean; get: (w: WeekNumbers) => number | null | undefined; sub?: boolean; bold?: boolean; note?: string };

const hq = (k: keyof HqStats) => (w: WeekNumbers) => (w.hq ? (w.hq[k] as number | null) : null);
const req = (k: keyof NonNullable<WeekNumbers['req']>) => (w: WeekNumbers) => (w.req ? w.req[k] : null);
const seesReq = (r: WeeklyReport) => r.this.req != null;
const allCerts = (w: WeekNumbers) => (w.certificates ?? 0) + (w.hq?.hq_certificates ?? 0);
const course = (k: keyof WeekNumbers['courses']) => (w: WeekNumbers) => w.courses?.[k] ?? 0;
const hqLessons = (w: WeekNumbers) => {
    if (!w.hq) return null;
    const v = [w.hq.vibe_coding_lessons, w.hq.ai_fundamentals_lessons, w.hq.other_lessons].filter((x): x is number => x != null);
    return v.length ? v.reduce((a, b) => a + b, 0) : null;
};

/** The report, line by line, in the COO's order. */
export const LINES: Line[] = [
    { kind: 'section', label: 'Registrations' },
    { kind: 'line', label: 'Total registrations', get: w => w.new_people, bold: true, note: 'Every person counted once.' },
    { kind: 'line', label: 'Online registrations', get: w => w.online, sub: true, note: 'Gave an email.' },
    { kind: 'line', label: 'Physical registrations', get: w => w.physical, sub: true, note: 'No email.' },
    { kind: 'section', label: 'Accounts and enrollments' },
    { kind: 'line', label: 'Accounts opened', get: w => w.accounts },
    { kind: 'line', label: 'Course enrollments', get: w => w.enrolments },
    { kind: 'section', label: 'Course enrollments online breakdown' },
    { kind: 'line', label: 'AI Fundamentals', get: course('ai_fundamentals') },
    { kind: 'line', label: 'Beyond the classroom', get: course('beyond_class') },
    { kind: 'line', label: 'Gemini for work', get: course('gemini') },
    { kind: 'line', label: 'Advanced vibe coding', get: course('advanced_vibe') },
    { kind: 'line', label: 'Vibe coding', get: course('vibe') },
    { kind: 'line', label: 'General sign up', get: course('general') },
    { kind: 'line', label: 'Other courses', get: course('other') },
    { kind: 'section', label: 'Online studying' },
    { kind: 'line', label: 'Students studying', get: w => w.students_studying },
    { kind: 'line', label: 'Lectures completed', get: w => w.lectures_completed },
    { kind: 'line', label: 'Minutes watched', get: w => w.minutes_watched },
    { kind: 'line', label: 'Quizzes taken', get: w => w.quizzes },
    { kind: 'line', label: 'Live classes held', get: w => w.live_classes },
    { kind: 'line', label: 'Course ratings given', get: w => w.ratings },
    { kind: 'line', label: 'Average rating (out of 5)', get: w => w.rating_avg, sub: true },
    { kind: 'line', label: 'Questions asked by learners', get: w => w.questions },
    { kind: 'section', label: 'Certificates given out' },
    { kind: 'line', label: 'Certificates given out', get: allCerts, bold: true, note: 'Online courses + exams + HQ lessons.' },
    { kind: 'line', label: 'Online courses', get: w => w.certs_online, sub: true },
    { kind: 'line', label: 'Exams', get: w => w.certs_exam, sub: true },
    { kind: 'line', label: 'HQ lessons', get: hq('hq_certificates'), sub: true, note: 'Typed in on the desk.' },
    { kind: 'section', label: 'Exams' },
    { kind: 'line', label: 'Final course exams taken', get: w => w.finals },
    { kind: 'line', label: 'Passed', get: w => w.finals_passed, sub: true },
    { kind: 'line', label: 'Public exams written', get: w => w.public_exams },
    { kind: 'line', label: 'Passed (certificate)', get: w => w.public_exams_passed, sub: true },
    { kind: 'section', label: 'Website stats' },
    { kind: 'line', label: 'Views', get: w => w.views },
    { kind: 'line', label: 'Unique visitors', get: w => w.unique_visitors },
    { kind: 'line', label: 'Came back 2 or more times', get: w => w.came_back },
    { kind: 'line', label: 'Visited Welile Technologies', get: w => w.welile_tech },
    { kind: 'section', label: 'Physical stats (HQ)' },
    { kind: 'line', label: 'Lessons taught at HQ', get: hqLessons, bold: true },
    { kind: 'line', label: 'Vibe coding', get: hq('vibe_coding_lessons'), sub: true },
    { kind: 'line', label: 'AI Fundamentals', get: hq('ai_fundamentals_lessons'), sub: true },
    { kind: 'line', label: 'Other lessons', get: hq('other_lessons'), sub: true },
    { kind: 'line', label: 'Students who attended at HQ', get: hq('hq_attendees') },
    { kind: 'line', label: 'Google call AI Fundamentals', get: hq('google_call_lessons') },
    { kind: 'line', label: 'Students on the Google calls', get: hq('google_call_attendees'), sub: true },
    { kind: 'line', label: 'HQ enquiries (visitors)', get: w => w.hq_enquiries },
    { kind: 'line', label: 'HQ course enrolments', get: w => w.hq_enrolled },
    { kind: 'line', label: 'HQ graduates', get: w => w.hq_graduated },
    { kind: 'line', label: 'Outreach requests (e.g. rent)', get: w => w.outreach_requests },
    { kind: 'section', label: 'Requisitions', show: seesReq },
    { kind: 'line', label: 'Requisitions raised', get: req('raised'), show: seesReq },
    { kind: 'line', label: 'Amount requested (UGX)', get: req('raised_ugx'), sub: true, show: seesReq },
    { kind: 'line', label: 'Approved', get: req('approved'), show: seesReq },
    { kind: 'line', label: 'Amount approved (UGX)', get: req('approved_ugx'), sub: true, show: seesReq },
    { kind: 'line', label: 'Paid', get: req('paid'), show: seesReq },
    { kind: 'line', label: 'Amount paid (UGX)', get: req('paid_ugx'), sub: true, show: seesReq },
    { kind: 'line', label: 'Declined', get: req('declined'), show: seesReq },
    { kind: 'line', label: 'Still waiting today', get: req('open_now'), show: seesReq, note: 'Raised and not yet paid or declined, as of now.' },
];

/** Course lines that are 0 in both weeks are left out, so the report stays as short as the COO's. */
const OPTIONAL = new Set(['Vibe coding', 'Other courses', 'Other lessons', 'Students who attended at HQ', 'Students on the Google calls',
    'HQ enquiries (visitors)', 'HQ course enrolments', 'HQ graduates', 'Outreach requests (e.g. rent)', 'Questions asked by learners']);
export function visibleLines(r: WeeklyReport): Line[] {
    return LINES.filter(l => {
        if (l.show && !l.show(r)) return false;
        if (l.kind === 'section' || !OPTIONAL.has(l.label)) return true;
        const a = l.get(r.this); const b = l.get(r.last);
        return (a != null && a !== 0) || (b != null && b !== 0);
    });
}

export const num = (v: number | null | undefined) => (v == null ? '-' : Number(v).toLocaleString('en-US'));

const DAY = (d: string, o: Intl.DateTimeFormatOptions) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
/** "14 Dec to 20 Dec 2026", "18 Dec 2026" or "December 2026". */
export const weekLabel = (from: string, to: string) => {
    if (from === to) return DAY(from, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const lastOfMonth = new Date(Date.UTC(+from.slice(0, 4), +from.slice(5, 7), 0)).toISOString().slice(0, 10);
    if (from.endsWith('-01') && to === lastOfMonth) return DAY(from, { month: 'long', year: 'numeric' });
    return `${DAY(from, { day: 'numeric', month: 'short' })} to ${DAY(to, { day: 'numeric', month: 'short', year: 'numeric' })}`;
};
/** Short column heading: "14–20 Dec", "18 Dec", "Dec 2026", "28 Nov–4 Dec". */
export const shortWeek = (from: string, to: string) => {
    if (from === to) return DAY(from, { day: 'numeric', month: 'short' });
    const lastOfMonth = new Date(Date.UTC(+from.slice(0, 4), +from.slice(5, 7), 0)).toISOString().slice(0, 10);
    if (from.endsWith('-01') && to === lastOfMonth) return DAY(from, { month: 'short', year: 'numeric' });
    return from.slice(0, 7) === to.slice(0, 7)
        ? `${DAY(from, { day: 'numeric' })}–${DAY(to, { day: 'numeric', month: 'short' })}`
        : `${DAY(from, { day: 'numeric', month: 'short' })}–${DAY(to, { day: 'numeric', month: 'short' })}`;
};

export async function loadWeeklyReport(from: string, to: string): Promise<{ data?: WeeklyReport; error?: string }> {
    const { data, error } = await supabaseClient.rpc('report_numbers', { p_from: from, p_to: to });
    if (error) return { error: /report_numbers|schema cache|could not find the function/i.test(error.message)
        ? 'The numbers report is not set up on the database yet. Ask the engineer to apply the latest database update.' : error.message };
    return { data: data as WeeklyReport };
}

export interface HqInput {
    vibe: number | null; ai: number | null; google: number | null; googleAttendees: number | null;
    other: number | null; otherNote: string; attendees: number | null; certificates: number | null; note: string;
}
export async function saveHqStats(week: string, v: HqInput): Promise<{ error?: string }> {
    const { error } = await supabaseClient.rpc('weekly_hq_stats_save', {
        p_week: week, p_vibe: v.vibe, p_ai: v.ai, p_google: v.google, p_google_attendees: v.googleAttendees,
        p_other: v.other, p_other_note: v.otherNote, p_attendees: v.attendees, p_certificates: v.certificates, p_note: v.note,
    });
    return error ? { error: error.message } : {};
}

/** The report as plain text, in the COO's message format, last week in brackets. */
export function reportText(r: WeeklyReport): string {
    const out: string[] = [`Welile School of AI: report, ${weekLabel(r.this.from, r.this.to)}`, `(the period before, ${shortWeek(r.last.from, r.last.to)}, in brackets)`];
    for (const l of visibleLines(r)) {
        if (l.kind === 'section') { out.push('', `${l.label}:`); continue; }
        out.push(`${l.sub ? '  ' : ''}${l.label}: ${num(l.get(r.this))} (${num(l.get(r.last))})`);
    }
    return out.join('\n');
}

// ---- Excel ------------------------------------------------------------------------------------------------------
type Row = Record<string, any>;
interface Rows { people: Row[]; accounts: Row[]; enrolments: Row[] }

const PURPLE = 'FF5B2BC4';
const fill = (argb: string) => ({ type: 'pattern' as const, pattern: 'solid' as const, fgColor: { argb } });
const kampala = (iso: string | null | undefined) => (iso ? new Date(new Date(iso).getTime() + 3 * 3600 * 1000) : null);
const day10 = (d: string | null | undefined) => (d ? String(d).slice(0, 10) : null);
const yes = (v: unknown) => (v === true || v === 'true' || v === 'Yes' ? 'Yes' : v === false || v === 'false' || v === 'No' ? 'No' : null);
const ONLINE = (r: Row) => (r.online != null ? !!r.online : !!(r.email && String(r.email).trim()));

/** One template People row per person (the database already counts each person once).
 *  "How reached": Online (gave an email) or Field (no email), in the template's own list values. */
function people(rows: Row[]): Row[] {
    return rows.map(r => {
        const o = r.op || {};
        const online = ONLINE(r);
        return {
            learner_id: o.learner_id || r.learner_id, name: r.name, phone: r.phone, sex: o.sex, age_band: o.age_band,
            district: o.district, sub_county: o.sub_county, village: o.village || (o.district ? null : r.location), occupation: o.occupation,
            smartphone: o.smartphone, channel: online ? (r.agent ? 'Online - agent link' : 'Online - self') : 'Field',
            reached_by: r.agent, first_reached_on: day10(o.first_reached_on) || day10(kampala(r.at)?.toISOString()),
            consent: yes(r.consent) || o.consent, account_opened: r.account ? 'Yes' : 'No', enrolled: r.enrolled ? 'Yes' : 'No',
            completed: r.cert_date ? 'Yes' : null, certificate_no: o.certificate_no, certificate_date: day10(r.cert_date),
            outcome: [r.course ? `Registered for ${r.course}` : '', r.email ? `Email ${r.email}` : ''].filter(Boolean).join('. ') || null,
        };
    });
}

type More = { certificates?: Row[]; requisitions?: Row[] | null };

/** After the template: one row per certificate given out, and (CEO / COO) one row per requisition of the period. */
function extraSheets(wb: any, m: More) {
    const sheet = (name: string, cols: [string, string, number][], rows: Row[]) => {
        const S = wb.addWorksheet(name);
        cols.forEach(([, h, w], i) => {
            S.getColumn(i + 1).width = w;
            const c = S.getCell(1, i + 1); c.value = h; c.font = { bold: true, color: { argb: 'FFFFFFFF' } }; c.fill = fill(PURPLE);
        });
        rows.forEach((r, j) => cols.forEach(([k], i) => {
            const v = r[k];
            const c = S.getCell(j + 2, i + 1);
            c.value = v == null || v === '' ? null : /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? new Date(`${v}T00:00:00Z`) : v;
            if (c.value instanceof Date) c.numFmt = 'dd/mm/yyyy';
            if (k.endsWith('_ugx')) c.numFmt = '#,##0';
        }));
        S.views = [{ state: 'frozen', ySplit: 1 }];
        if (rows.length) S.autoFilter = { from: { row: 1, column: 1 }, to: { row: rows.length + 1, column: cols.length } };
    };
    sheet('Certificates', [['date', 'Date given', 12], ['certificate_no', 'Certificate no.', 28], ['learner_id', 'Learner ID', 12],
        ['name', 'Name on certificate', 30], ['phone', 'Phone', 15], ['email', 'Email', 30], ['course', 'Course or exam', 44],
        ['kind', 'Kind', 14]], m.certificates || []);
    if (m.requisitions) sheet('Requisitions', [['no', 'No.', 6], ['raised', 'Raised', 12], ['by', 'Raised by', 22], ['what', 'What', 36],
        ['amount_ugx', 'Amount (UGX)', 14], ['why', 'Why', 50], ['status', 'Status', 16], ['approved', 'Approved / decided', 14],
        ['approved_by', 'By', 20], ['paid', 'Paid', 12], ['paid_by', 'Paid by', 20], ['reference', 'Payment ref.', 16], ['note', 'Note', 40]],
        m.requisitions);
}

export const weeklyFileName = (from: string, to: string) => `Welile_SoAI_Report_${from}_to_${to}.xlsx`;

/** The Weekly Outreach Template, filled for the period (How to fill, People, Week check, Lessons, Requests, Lists),
 *  with a Summary sheet in front carrying every report line, this period and the one before. */
export async function buildWeeklyWorkbook(r: WeeklyReport): Promise<Blob> {
    const [a, b, c, m] = await Promise.all([
        supabaseClient.rpc('report_numbers_rows', { p_from: r.from, p_to: r.to }),
        supabaseClient.rpc('op_report_rows', { p_from: r.from, p_to: r.to, p_staff: null }),
        supabaseClient.rpc('report_numbers_lessons', { p_from: r.from, p_to: r.to }),
        supabaseClient.rpc('report_numbers_more', { p_from: r.from, p_to: r.to }),
    ]);
    const err = a.error || b.error || c.error || m.error;
    if (err) throw new Error(err.message);
    const rows = a.data as { people: Row[] };
    const op = (b.data || { requests: [] }) as { requests: Row[] };
    // Every lesson of the period: online (website / app), HQ (register and the classes typed in), field (agents)
    const lessons = (c.data || []) as Row[];
    const inPeriod = (d: unknown) => { const x = String(d ?? '').slice(0, 10); return x >= r.from && x <= r.to; };
    const list = people(rows.people || []);

    const summary = (wb: any) => {
        const S = wb.addWorksheet('Summary', { views: [{ showGridLines: false }] });
        S.getColumn(1).width = 44; S.getColumn(2).width = 16; S.getColumn(3).width = 16; S.getColumn(4).width = 12; S.getColumn(5).width = 60;
        S.getCell('A1').value = `Welile School of AI: report, ${weekLabel(r.this.from, r.this.to)}`;
        S.getCell('A1').font = { bold: true, size: 14, color: { argb: PURPLE } };
        S.getCell('A2').value = `Kampala time. Last column: ${weekLabel(r.last.from, r.last.to)}. Read from the live system on ${new Date(r.read_at).toLocaleString('en-GB', { timeZone: 'Africa/Kampala', dateStyle: 'medium', timeStyle: 'short' })}.${r.complete ? '' : ' This period is not over yet.'} Physical stats are typed in per week on the desk; a longer period adds up the whole weeks inside it.`;
        S.getCell('A2').font = { italic: true, size: 10, color: { argb: 'FF666666' } };
        ['Line', shortWeek(r.this.from, r.this.to), shortWeek(r.last.from, r.last.to), 'Change', 'Note'].forEach((h, i) => {
            const c = S.getCell(4, i + 1); c.value = h; c.font = { bold: true, color: { argb: 'FFFFFFFF' } }; c.fill = fill(PURPLE);
        });
        let rn = 5;
        for (const l of visibleLines(r)) {
            if (l.kind === 'section') {
                const c = S.getCell(rn, 1); c.value = l.label; c.font = { bold: true, color: { argb: PURPLE } };
                rn += 1; continue;
            }
            const a = l.get(r.this); const b = l.get(r.last);
            S.getCell(rn, 1).value = `${l.sub ? '    ' : ''}${l.label}`;
            if (l.bold) S.getCell(rn, 1).font = { bold: true };
            if (a != null) S.getCell(rn, 2).value = a;
            if (b != null) S.getCell(rn, 3).value = b;
            if (a != null && b != null) S.getCell(rn, 4).value = { formula: `B${rn}-C${rn}` };
            [2, 3, 4].forEach(k => { S.getCell(rn, k).numFmt = '#,##0;[Red]-#,##0'; });
            if (l.bold) [2, 3].forEach(k => { S.getCell(rn, k).font = { bold: true }; });
            if (l.note) { S.getCell(rn, 5).value = l.note; S.getCell(rn, 5).font = { size: 9, color: { argb: 'FF777777' } }; }
            rn += 1;
        }
        rn += 1;
        const foot = (t: string) => { const c = S.getCell(rn, 1); c.value = t; c.font = { italic: true, size: 9, color: { argb: 'FF777777' } }; rn += 1; };
        foot(`People sheet: ${list.length.toLocaleString()} people registered in this period, one row each (same phone, else same email, is the same person).`);
        foot(`Lessons sheet: ${lessons.length.toLocaleString()} lessons. Where says Online (finished on the website or app), HQ (attendance register, and one row per HQ class typed in on the desk) or Field (agents).`);
        foot('How reached (People sheet): Online = the person gave an email; Field = no email (a physical registration).');
        foot('Course breakdown: website sign-ups by the course chosen at sign-up, so it need not add up to course enrollments.');
        if (r.this.hq?.note) foot(`HQ note: ${r.this.hq.note}`);
        if (r.this.hq?.other_lessons_note) foot(`Other HQ lessons: ${r.this.hq.other_lessons_note}`);
        S.views = [{ state: 'frozen', ySplit: 4, showGridLines: false }];

    };

    return buildOutreachWorkbook(
        { people: list, lessons, requests: (op.requests || []).filter(q => inPeriod(q.date)) },
        { from: r.from, to: r.to, firstSheets: summary, lastSheets: wb => extraSheets(wb, (m.data || {}) as More) },
    );
}
