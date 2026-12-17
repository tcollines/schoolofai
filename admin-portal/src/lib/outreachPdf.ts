// PDF of the outreach report (CEO, COO and Marketing desks): the Week check numbers, the by-agent table, and the
// People, Lessons and Requests lists. jsPDF is loaded only when someone taps Download.
import type { Row } from './outreachTemplate';

export interface OutreachTotals {
    people: number; new: number; growth: number; no_phone: number; consent_yes: number; lessons: number; days_taught: number;
    certificates: number; rent: number; job: number; partnership: number; requests_in_period: number;
    account_opened: number; enrolled: number; completed: number; using_ai: number; got_job: number; follow_up: number;
    under_18: number; female: number; male: number;
}
export interface AgentLine extends OutreachTotals { staff_id: string; name: string; code: string; active: boolean; listed: number }
export interface OutreachReportData { from: string; to: string; totals: OutreachTotals; by_agent: AgentLine[]; agents: { staff_id: string; name: string; code: string; active: boolean }[] }
export interface PdfInput { report: OutreachReportData; rows: { people: Row[]; lessons: Row[]; requests: Row[] }; label: string; kindLabel: string; scope: string; periodWord: string }

const PURPLE: [number, number, number] = [91, 43, 196];
const GRID: [number, number, number] = [228, 220, 243];
const LOGO_RATIO = 352 / 1435;
const latin = (s: unknown) => String(s ?? '').normalize('NFC').replace(/[‘’]/g, '\'').replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const dayText = (s: unknown) => { const m = String(s ?? '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}` : ''; };

const logoDataUrl = async (): Promise<string | null> => {
    try {
        const res = await fetch(`${(import.meta as unknown as { env: { BASE_URL: string } }).env.BASE_URL}brand/logo.png`);
        if (!res.ok) return null;
        const blob = await res.blob();
        return await new Promise<string>((resolve, reject) => { const fr = new FileReader(); fr.onload = () => resolve(String(fr.result)); fr.onerror = reject; fr.readAsDataURL(blob); });
    } catch { return null; }
};

export const checkLines = (t: OutreachTotals, w: string): [string, string][] => [
    ['People on the list (all weeks)', t.people.toLocaleString()],
    [`New people this ${w}`, t.new.toLocaleString()],
    [`Growth this ${w}`, `${(Number(t.growth) * 100).toFixed(1)}%`],
    ['People with no phone', t.no_phone.toLocaleString()],
    ['People who agreed to be contacted', t.consent_yes.toLocaleString()],
    [`Lessons this ${w}`, t.lessons.toLocaleString()],
    ['Certificates (all weeks)', t.certificates.toLocaleString()],
    ['Rent requests (all)', t.rent.toLocaleString()],
    ['Job requests (all)', t.job.toLocaleString()],
    ['Partnership requests (all)', t.partnership.toLocaleString()],
];

export async function buildOutreachPdf(input: PdfInput): Promise<Blob> {
    const { jsPDF } = await import('jspdf');
    const autoTable = (await import('jspdf-autotable')).default;
    const { report: r, rows, label, kindLabel, scope, periodWord } = input;
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const W = doc.internal.pageSize.getWidth();
    const M = 36;
    const logo = await logoDataUrl();
    const now = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Kampala', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date());

    const drawHeader = () => {
        if (logo) doc.addImage(logo, 'PNG', M, 14, 130, 130 * LOGO_RATIO, 'welile-logo', 'FAST');
        doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...PURPLE);
        doc.text('Outreach report', W - M, 26, { align: 'right' });
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(95, 85, 125);
        doc.text(latin(`${label} | ${scope}`), W - M, 39, { align: 'right' });
        doc.setDrawColor(...PURPLE); doc.setLineWidth(1.2); doc.line(M, 52, W - M, 52);
    };
    const common = {
        margin: { top: 64, bottom: 40, left: M, right: M },
        styles: { font: 'helvetica', fontSize: 8, cellPadding: 3.5, textColor: [40, 34, 60] as [number, number, number], lineColor: GRID, lineWidth: 0.4, overflow: 'linebreak' as const },
        headStyles: { fillColor: PURPLE, textColor: [255, 255, 255] as [number, number, number], fontStyle: 'bold' as const },
        alternateRowStyles: { fillColor: [250, 248, 254] as [number, number, number] },
        didDrawPage: drawHeader,
    };
    const heading = (text: string, y: number) => { doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(47, 18, 89); doc.text(latin(text), M, y); };
    const after = () => ((doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY);

    drawHeader();
    doc.setFillColor(...PURPLE); doc.roundedRect(M, 64, W - M * 2, 62, 8, 8, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(20);
    doc.text('Outreach report', M + 18, 92);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(11);
    doc.text(latin(`${kindLabel}  |  ${label}  |  ${scope}`), M + 18, 111);
    doc.setFontSize(8.5); doc.text(latin(`Prepared ${now} (Kampala time)  |  Confidential`), W - M - 14, 111, { align: 'right' });

    heading('Week check', 150);
    autoTable(doc, { ...common, startY: 158, tableWidth: 360, head: [['Check', 'Number']], body: checkLines(r.totals, periodWord), columnStyles: { 1: { halign: 'right', fontStyle: 'bold' } } });
    const t = r.totals;
    autoTable(doc, {
        ...common, startY: 158, margin: { ...common.margin, left: M + 380 }, tableWidth: W - M * 2 - 380,
        head: [['Progress (everyone on the list)', 'Number']],
        body: [['Opened an account', t.account_opened], ['Enrolled in a course', t.enrolled], ['Completed a course', t.completed], ['Now using AI for work', t.using_ai],
            ['Got a job / gig', t.got_job], ['Need follow-up', t.follow_up], ['Under 18', t.under_18], ['Female / male', `${t.female} / ${t.male}`],
            [`Days taught this ${periodWord}`, t.days_taught], [`Requests this ${periodWord}`, t.requests_in_period]].map(([a, b]) => [String(a), String(b)]),
        columnStyles: { 1: { halign: 'right', fontStyle: 'bold' } },
    });

    if (r.by_agent.length > 1) {
        heading('By agent (a person listed by two agents counts for whoever reached them first)', after() + 26);
        autoTable(doc, {
            ...common, startY: after() + 34,
            head: [['Agent', 'Code', 'On the list', `New this ${periodWord}`, 'Growth', 'No phone', 'Agreed to contact', `Lessons this ${periodWord}`, 'Certificates', 'Rent', 'Job', 'Partnership']],
            body: r.by_agent.map(a => [latin(a.name), latin(a.code), a.people, a.new, `${(Number(a.growth) * 100).toFixed(1)}%`, a.no_phone, a.consent_yes, a.lessons, a.certificates, a.rent, a.job, a.partnership].map(String)),
            columnStyles: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i + 2, { halign: 'right' as const }])),
        });
    }

    doc.addPage(); drawHeader();
    heading(`People (${rows.people.length})`, 80);
    autoTable(doc, {
        ...common, startY: 88,
        head: [['Learner ID', 'Name', 'Phone', 'Sex', 'Age', 'District', 'Village', 'Occupation', 'How reached', 'Agent', 'First reached', 'Contact?', 'Account', 'Enrolled', 'Completed', 'Certificate', 'Follow-up']],
        body: rows.people.map(p => [p.learner_id, p.name, p.phone, p.sex, p.age_band, p.district, p.village, p.occupation, p.channel, p.agent, dayText(p.first_reached_on), p.consent, p.account_opened, p.enrolled, p.completed, p.certificate_no, p.follow_up].map(latin)),
        styles: { ...common.styles, fontSize: 7 },
    });
    heading(`Lessons (${rows.lessons.length})`, after() + 26);
    autoTable(doc, {
        ...common, startY: after() + 34,
        head: [['Date', 'Learner ID', 'Name', 'Course', 'Lesson / topic', 'Where', 'Teacher', 'Quiz %', 'Agent']],
        body: [...rows.lessons].reverse().map(l => [dayText(l.date), l.learner_id, l.name, l.course, l.lesson, l.mode, l.teacher, l.quiz_score ?? '', l.agent].map(latin)),
    });
    heading(`Requests (${rows.requests.length})`, after() + 26);
    autoTable(doc, {
        ...common, startY: after() + 34,
        head: [['Date', 'Request ID', 'Type', 'Name', 'Phone', 'District', 'Area', 'Rent (UGX)', 'Landlord', 'Status', 'Agent', 'Notes']],
        body: [...rows.requests].reverse().map(q => [dayText(q.date), q.request_id, q.type, q.name, q.phone, q.district, q.area, q.rent_amount ? Number(q.rent_amount).toLocaleString() : '',
            [q.landlord_name, q.landlord_phone].filter(Boolean).join(' '), q.coo_status === 'sent_to_tenant_ops' ? 'Sent to Tenant Ops' : q.coo_status === 'closed' ? 'Closed' : 'New', q.agent, q.note].map(latin)),
    });

    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
        doc.setPage(i); doc.setFontSize(8); doc.setTextColor(140, 130, 160);
        doc.text(`Page ${i} of ${pages}`, W - M, doc.internal.pageSize.getHeight() - 18, { align: 'right' });
    }
    return doc.output('blob');
}
