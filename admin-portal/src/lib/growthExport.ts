// Branded downloads of the Growth report: an Excel workbook (summary, courses, agents, day by day, and every person with
// their contact details and who registered them) and a PDF of the same. Both libraries are loaded only when someone taps
// Download, so the rest of the admin console stays light.

export type Channel = 'own' | 'link' | 'agent';
export type Split = Record<Channel | 'total', number>;
export type Stage = 'registered' | 'account' | 'started' | 'completed' | 'graduated';
export type Stages = Partial<Record<Stage, Split>>;
export interface CourseRow { slug: string; title: string; registered: Split; started: Split; completed: Split; graduated: Split }
export interface AgentRow { staff_id: string; name: string; registered_by_agent: number; registered_by_link: number; registered: number; account: number; started: number; completed: number; graduated: number }
export interface DayRow { day: string; registered: number; account: number; started: number; completed: number; graduated: number }
export interface Report { from: string; to: string; days: number; totals: Stages; previous: Stages; all_time: Stages; by_course: CourseRow[]; agents: AgentRow[]; daily: DayRow[] }
export interface GrowthPerson {
    name: string | null; email: string | null; phone: string | null; location: string | null;
    course: string | null; course_title: string | null; channel: Channel; registered_by: string | null; agent_code: string | null;
    how: string; campaign: string | null; notes: string | null; source: string | null;
    registered_at: string | null; account_at: string | null; started_at: string | null; completed_at: string | null; graduated_at: string | null; status: string;
}
export interface ExportInput { report: Report; people: GrowthPerson[]; label: string; kindLabel: string }

const ZERO: Split = { own: 0, link: 0, agent: 0, total: 0 };
export const STAGE_LABELS: Record<Stage, string> = { registered: 'Registered', account: 'Opened an account', started: 'Started studying', completed: 'Completed', graduated: 'Graduated' };
const STAGE_ORDER: Stage[] = ['registered', 'account', 'started', 'completed', 'graduated'];
const CHANNEL_LABELS: Record<Channel, string> = { own: 'Came on their own', link: 'Through an agent\'s link', agent: 'Registered by an agent' };
const get = (s: Stages | undefined, k: Stage): Split => s?.[k] ?? ZERO;

const PURPLE = '491E8A';
const PURPLE_DARK = '2F1259';
const LAVENDER = 'F3EEFB';
const GRID = 'E4DCF3';
const STATUS_FILL: Record<string, string> = { Graduated: 'D9F2E4', Completed: 'E3F0FF', Studying: 'FFF4D6', 'Has an account': 'F3EEFB', 'Registered, no account yet': 'F6F6F6' };

// ---- helpers ----------------------------------------------------------------------------------------------------
const tidyTitle = (slug: string, t: string) => (slug === 'general-sign-up' ? 'General sign-up (no course chosen)' : t.replace(/\bAi\b/g, 'AI').replace(/\bWith\b/g, 'with').replace(/\bAnd\b/g, 'and'));
const personCourse = (p: GrowthPerson) => (p.course ? tidyTitle(p.course, p.course_title || p.course) : '(account only)');

/** Kampala wall-clock parts of a timestamp. */
const kampala = (iso: string | null) => {
    if (!iso) return null;
    const d = new Date(iso);
    if (isNaN(d.getTime())) return null;
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Kampala', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d);
    const g = (t: string) => Number(parts.find(p => p.type === t)?.value);
    return { y: g('year'), m: g('month'), d: g('day'), h: g('hour'), mi: g('minute') };
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const text = (iso: string | null, withTime = true) => {
    const k = kampala(iso);
    if (!k) return '';
    const day = `${String(k.d).padStart(2, '0')} ${MONTHS[k.m - 1]} ${k.y}`;
    return withTime ? `${day}, ${String(k.h).padStart(2, '0')}:${String(k.mi).padStart(2, '0')}` : day;
};
/** A real Excel date that shows the Kampala wall-clock time (Excel has no time zones). */
const excelDate = (iso: string | null): Date | null => { const k = kampala(iso); return k ? new Date(Date.UTC(k.y, k.m - 1, k.d, k.h, k.mi)) : null; };
const pct = (now: number, before: number) => (!before && !now ? 'no change' : !before ? 'new' : `${now >= before ? '+' : '-'}${Math.abs(Math.round(((now - before) / before) * 100))}%`);
const nowText = () => text(new Date().toISOString());
const slug = (s: string) => s.replace(/[^\w.-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
export const exportFileName = (input: ExportInput, ext: 'xlsx' | 'pdf') => `Welile-growth-report-${input.report.from}${input.report.to !== input.report.from ? `-to-${input.report.to}` : ''}-${slug(input.kindLabel)}.${ext}`;

const logoDataUrl = async (): Promise<string | null> => {
    try {
        const res = await fetch(`${(import.meta as unknown as { env: { BASE_URL: string } }).env.BASE_URL}brand/logo.png`);
        if (!res.ok) return null;
        const blob = await res.blob();
        return await new Promise<string>((resolve, reject) => { const fr = new FileReader(); fr.onload = () => resolve(String(fr.result)); fr.onerror = reject; fr.readAsDataURL(blob); });
    } catch { return null; }
};
const LOGO_RATIO = 352 / 1435;

const READ_ME: [string, string][] = [
    ['Registered', 'Left their details online, or were registered by an agent. Counted once per course, in the period it happened.'],
    ['Opened an account', 'Created an account on the system. Counted once, not per course.'],
    ['Started studying', 'Opened their first lesson of a course.'],
    ['Completed', 'Finished every lesson and quiz of a course (the final assessment is separate).'],
    ['Graduated', 'Passed the final assessment and was issued the certificate.'],
    ['Came on their own', 'Nobody brought them: they found the school themselves.'],
    ['Through an agent\'s link', 'They signed up themselves using an agent\'s personal link.'],
    ['Registered by an agent', 'An agent registered them in the field. The agent\'s name is in the "Registered by" column.'],
    ['Channel', 'A person keeps the same channel for ever, whichever course they take.'],
    ['People list', 'Every person and course that had something happen in the period. The dates show when each stage happened, even if it was before the period.'],
    ['Times', 'All dates and times are Kampala time (EAT). Weeks run Monday to Sunday.'],
];

// ---- Excel ------------------------------------------------------------------------------------------------------
export async function buildGrowthXlsx(input: ExportInput): Promise<Blob> {
    const ExcelJS = (await import('exceljs')).default;
    const { report: r, people, label, kindLabel } = input;
    const wb = new ExcelJS.Workbook();
    wb.creator = 'Welile School of AI';
    wb.created = new Date();
    const logo = await logoDataUrl();
    const logoId = logo ? wb.addImage({ base64: logo, extension: 'png' }) : null;

    type Ws = import('exceljs').Worksheet;
    const font = (o: Partial<import('exceljs').Font> = {}): Partial<import('exceljs').Font> => ({ name: 'Calibri', size: 11, ...o });
    const thin = { style: 'thin' as const, color: { argb: `FF${GRID}` } };
    const border = { top: thin, left: thin, bottom: thin, right: thin };

    /** Logo, purple title band and a grey line, at the top of every sheet. Returns the next free row. */
    const brand = (ws: Ws, title: string, sub: string, cols: number): number => {
        ws.getRow(1).height = 46;
        if (logoId !== null) ws.addImage(logoId, { tl: { col: 0.1, row: 0.12 }, ext: { width: 220, height: 220 * LOGO_RATIO }, editAs: 'oneCell' });
        ws.getCell(1, Math.max(cols, 2)).value = 'Welile School of AI';
        ws.getCell(1, Math.max(cols, 2)).font = font({ size: 12, bold: true, color: { argb: `FF${PURPLE}` } });
        ws.getCell(1, Math.max(cols, 2)).alignment = { horizontal: 'right', vertical: 'middle' };
        ws.mergeCells(2, 1, 2, cols);
        const t = ws.getCell(2, 1);
        t.value = title; t.font = font({ size: 18, bold: true, color: { argb: 'FFFFFFFF' } });
        t.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${PURPLE}` } };
        t.alignment = { vertical: 'middle', indent: 1 };
        ws.getRow(2).height = 34;
        ws.mergeCells(3, 1, 3, cols);
        const s = ws.getCell(3, 1);
        s.value = sub; s.font = font({ size: 10, color: { argb: 'FF5B4F7A' } });
        s.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${LAVENDER}` } };
        s.alignment = { vertical: 'middle', indent: 1 };
        ws.getRow(3).height = 20;
        return 5;
    };
    const section = (ws: Ws, row: number, text_: string, cols: number) => {
        ws.mergeCells(row, 1, row, cols);
        const c = ws.getCell(row, 1);
        c.value = text_; c.font = font({ size: 13, bold: true, color: { argb: `FF${PURPLE_DARK}` } });
        c.border = { bottom: { style: 'medium', color: { argb: `FF${PURPLE}` } } };
        ws.getRow(row).height = 22;
        return row + 1;
    };
    const header = (ws: Ws, row: number, heads: string[]) => {
        heads.forEach((h, i) => {
            const c = ws.getCell(row, i + 1);
            c.value = h; c.font = font({ bold: true, color: { argb: 'FFFFFFFF' } });
            c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${PURPLE}` } };
            c.alignment = { vertical: 'middle', horizontal: i === 0 ? 'left' : 'center', wrapText: true };
            c.border = border;
        });
        ws.getRow(row).height = 30;
        return row + 1;
    };
    const dataRow = (ws: Ws, row: number, vals: (string | number | Date | null)[], band: boolean, bold = false) => {
        vals.forEach((v, i) => {
            const c = ws.getCell(row, i + 1);
            c.value = v as never; c.font = font({ bold });
            c.border = border;
            c.alignment = { vertical: 'middle', horizontal: i === 0 ? 'left' : typeof v === 'number' ? 'right' : 'center' };
            if (band) c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFAF8FE' } };
            if (typeof v === 'number') c.numFmt = '#,##0';
        });
    };
    const meta = `${kindLabel} report  -  ${label}  -  Prepared ${nowText()} (Kampala time)  -  For the CEO, COO and Marketing desk  -  Confidential`;

    // 1. Summary
    {
        const ws = wb.addWorksheet('Summary', { views: [{ showGridLines: false }], properties: { tabColor: { argb: `FF${PURPLE}` } } });
        ws.columns = [{ width: 34 }, { width: 18 }, { width: 18 }, { width: 18 }, { width: 14 }, { width: 16 }, { width: 14 }];
        let row = brand(ws, `Growth report  -  ${label}`, meta, 7);
        row = section(ws, row, 'The journey in this period', 7);
        row = header(ws, row, ['Stage', CHANNEL_LABELS.own, CHANNEL_LABELS.link, CHANNEL_LABELS.agent, 'Total', 'Previous period', 'Change']);
        STAGE_ORDER.forEach((s, i) => { const v = get(r.totals, s); const p = get(r.previous, s); dataRow(ws, row++, [STAGE_LABELS[s], v.own, v.link, v.agent, v.total, p.total, pct(v.total, p.total)], i % 2 === 1, false); });
        row += 1;
        row = section(ws, row, 'So far, all time', 7);
        row = header(ws, row, ['Stage', CHANNEL_LABELS.own, CHANNEL_LABELS.link, CHANNEL_LABELS.agent, 'Total', '', '']);
        STAGE_ORDER.forEach((s, i) => { const v = get(r.all_time, s); dataRow(ws, row++, [STAGE_LABELS[s], v.own, v.link, v.agent, v.total, '', ''], i % 2 === 1); });
        row += 1;
        row = section(ws, row, 'By course', 7);
        row = header(ws, row, ['Course and stage', CHANNEL_LABELS.own, CHANNEL_LABELS.link, CHANNEL_LABELS.agent, 'Total', '', '']);
        if (r.by_course.length === 0) { ws.getCell(row, 1).value = 'No course activity in this period.'; ws.getCell(row, 1).font = font({ italic: true }); row += 1; }
        r.by_course.forEach(c => {
            ws.mergeCells(row, 1, row, 7);
            const h = ws.getCell(row, 1);
            h.value = tidyTitle(c.slug, c.title); h.font = font({ bold: true, color: { argb: `FF${PURPLE_DARK}` } });
            h.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${LAVENDER}` } };
            row += 1;
            (['registered', 'started', 'completed', 'graduated'] as const).forEach((k, i) => dataRow(ws, row++, [`   ${STAGE_LABELS[k]}`, c[k].own, c[k].link, c[k].agent, c[k].total, '', ''], i % 2 === 1));
        });
        ws.pageSetup = { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 };
        ws.headerFooter.oddFooter = '&LWelile School of AI - Confidential&RPage &P of &N';
    }

    // 2. Agents
    {
        const ws = wb.addWorksheet('Agents', { views: [{ showGridLines: false }], properties: { tabColor: { argb: 'FF2FA877' } } });
        ws.columns = [{ width: 30 }, { width: 16 }, { width: 16 }, { width: 16 }, { width: 14 }, { width: 14 }, { width: 14 }, { width: 14 }];
        let row = brand(ws, `Agents  -  ${label}`, 'Agents whose people registered or moved on in this period: those they registered themselves, plus those who signed up through their link.', 8);
        row = header(ws, row, ['Agent', 'Registered by them', 'Through their link', 'Registered, total', 'Opened an account', 'Started studying', 'Completed', 'Graduated']);
        if (r.agents.length === 0) { ws.getCell(row, 1).value = 'No agent activity in this period.'; ws.getCell(row, 1).font = font({ italic: true }); }
        r.agents.forEach((a, i) => dataRow(ws, row++, [a.name, a.registered_by_agent, a.registered_by_link, a.registered, a.account, a.started, a.completed, a.graduated], i % 2 === 1));
        ws.pageSetup = { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 };
    }

    // 3. Day by day
    if (r.daily.length > 0) {
        const ws = wb.addWorksheet('Day by day', { views: [{ showGridLines: false }], properties: { tabColor: { argb: 'FFF5B93A' } } });
        ws.columns = [{ width: 20 }, { width: 16 }, { width: 18 }, { width: 16 }, { width: 14 }, { width: 14 }];
        let row = brand(ws, `Day by day  -  ${label}`, 'People counted on the day each stage happened (Kampala days).', 6);
        row = header(ws, row, ['Day', 'Registered', 'Opened an account', 'Started studying', 'Completed', 'Graduated']);
        r.daily.forEach((d, i) => dataRow(ws, row++, [text(`${d.day}T12:00:00+03:00`, false), d.registered, d.account, d.started, d.completed, d.graduated], i % 2 === 1));
        ws.pageSetup = { orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 };
    }

    // 4. People (the raw list)
    {
        const ws = wb.addWorksheet('People', { views: [{ showGridLines: false, state: 'frozen', xSplit: 3, ySplit: 5 }], properties: { tabColor: { argb: 'FF2F7DD1' } } });
        const heads = ['#', 'Name', 'Phone', 'Email', 'Location', 'Course', 'Where they are now', 'How they came', 'Registered by (agent)', 'Agent code', 'Event or campaign', 'Source', 'Registered on', 'Account opened on', 'Started studying on', 'Completed on', 'Graduated on', 'Notes'];
        const widths = [6, 28, 16, 34, 22, 30, 24, 28, 24, 12, 22, 14, 20, 20, 20, 20, 20, 44];
        ws.columns = widths.map(w => ({ width: w }));
        brand(ws, `People  -  ${label}`, `${people.length.toLocaleString('en-GB')} rows: every person and course that had something happen in this period, with contact details, who registered them and when each stage happened.`, heads.length);
        const headRow = 5;
        header(ws, headRow, heads);
        let row = headRow + 1;
        people.forEach((p, i) => {
            const vals: (string | number | Date | null)[] = [
                i + 1, p.name || '', p.phone || '', p.email || '', p.location || '', personCourse(p), p.status, p.how,
                p.registered_by || (p.channel === 'own' ? '-' : ''), p.agent_code || '', p.campaign || '', p.source || '',
                excelDate(p.registered_at), excelDate(p.account_at), excelDate(p.started_at), excelDate(p.completed_at), excelDate(p.graduated_at), p.notes || '',
            ];
            vals.forEach((v, c) => {
                const cell = ws.getCell(row, c + 1);
                cell.value = v as never; cell.font = font({ size: 10 });
                cell.border = border;
                cell.alignment = { vertical: 'top', horizontal: c === 0 ? 'center' : 'left', wrapText: c === 17 };
                if (v instanceof Date) { cell.numFmt = 'dd mmm yyyy hh:mm'; cell.alignment = { vertical: 'top', horizontal: 'left' }; }
                if (c === 2) cell.numFmt = '@';
                if (i % 2 === 1) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFAF8FE' } };
            });
            const st = ws.getCell(row, 7);
            st.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: `FF${STATUS_FILL[p.status] || 'FFFFFF'}` } };
            st.font = font({ size: 10, bold: true });
            row++;
        });
        ws.autoFilter = { from: { row: headRow, column: 1 }, to: { row: Math.max(headRow, row - 1), column: heads.length } };
        ws.pageSetup = { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9, printTitlesRow: `${headRow}:${headRow}` };
        ws.headerFooter.oddFooter = '&LWelile School of AI - Confidential&RPage &P of &N';
    }

    // 5. Read me
    {
        const ws = wb.addWorksheet('What it means', { views: [{ showGridLines: false }] });
        ws.columns = [{ width: 28 }, { width: 100 }];
        let row = brand(ws, 'What each number means', meta, 2);
        row = header(ws, row, ['Term', 'Meaning']);
        READ_ME.forEach(([k, v], i) => {
            ws.getCell(row, 1).value = k; ws.getCell(row, 2).value = v;
            [1, 2].forEach(c => { const cell = ws.getCell(row, c); cell.font = font({ bold: c === 1 }); cell.border = border; cell.alignment = { vertical: 'top', wrapText: true }; if (i % 2 === 1) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFAF8FE' } }; });
            row++;
        });
    }

    const buf = await wb.xlsx.writeBuffer();
    return new Blob([buf as ArrayBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

// ---- PDF --------------------------------------------------------------------------------------------------------
const latin = (s: string | null | undefined) => (s ?? '').normalize('NFC').replace(/[‘’]/g, '\'').replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');

export async function buildGrowthPdf(input: ExportInput): Promise<Blob> {
    const { jsPDF } = await import('jspdf');
    const autoTable = (await import('jspdf-autotable')).default;
    const { report: r, people, label, kindLabel } = input;
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const W = doc.internal.pageSize.getWidth();
    const H = doc.internal.pageSize.getHeight();
    const M = 36;
    const logo = await logoDataUrl();
    const rgb = (hex: string): [number, number, number] => [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
    const purple = rgb(PURPLE);

    const drawHeader = () => {
        if (logo) doc.addImage(logo, 'PNG', M, 14, 130, 130 * LOGO_RATIO, 'welile-logo', 'FAST');
        doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...purple);
        doc.text('Growth report', W - M, 26, { align: 'right' });
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(95, 85, 125);
        doc.text(latin(label), W - M, 39, { align: 'right' });
        doc.setDrawColor(...purple); doc.setLineWidth(1.2); doc.line(M, 52, W - M, 52);
    };
    const common = {
        margin: { top: 64, bottom: 40, left: M, right: M },
        styles: { font: 'helvetica', fontSize: 8, cellPadding: 3.5, textColor: [40, 34, 60] as [number, number, number], lineColor: rgb(GRID), lineWidth: 0.4, overflow: 'linebreak' as const },
        headStyles: { fillColor: purple, textColor: [255, 255, 255] as [number, number, number], fontStyle: 'bold' as const, halign: 'center' as const },
        alternateRowStyles: { fillColor: [250, 248, 254] as [number, number, number] },
        didDrawPage: drawHeader,
    };

    // Title block
    drawHeader();
    doc.setFillColor(...purple); doc.roundedRect(M, 64, W - M * 2, 62, 8, 8, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(20);
    doc.text('Growth report', M + 18, 92);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(11);
    doc.text(`${kindLabel}  |  ${latin(label)}`, M + 18, 111);
    doc.setFontSize(8.5); doc.text(`Prepared ${nowText()} (Kampala time)  |  For the CEO, COO and Marketing desk  |  Confidential`, W - M - 14, 111, { align: 'right' });

    const stageRows = STAGE_ORDER.map(s => { const v = get(r.totals, s); const p = get(r.previous, s); return [STAGE_LABELS[s], v.own, v.link, v.agent, v.total, p.total, pct(v.total, p.total)]; });
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(...rgb(PURPLE_DARK));
    doc.text('The journey in this period', M, 150);
    autoTable(doc, {
        ...common, startY: 158, margin: { ...common.margin, top: 64 },
        head: [['Stage', CHANNEL_LABELS.own, CHANNEL_LABELS.link, CHANNEL_LABELS.agent, 'Total', 'Previous period', 'Change']],
        body: stageRows.map(x => x.map(String)),
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 150 }, 1: { halign: 'center' }, 2: { halign: 'center' }, 3: { halign: 'center' }, 4: { halign: 'center', fontStyle: 'bold' }, 5: { halign: 'center' }, 6: { halign: 'center' } },
    });

    const allRows = STAGE_ORDER.map(s => { const v = get(r.all_time, s); return [STAGE_LABELS[s], v.own, v.link, v.agent, v.total]; });
    let y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 22;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(...rgb(PURPLE_DARK)); doc.text('So far, all time', M, y);
    autoTable(doc, {
        ...common, startY: y + 8,
        head: [['Stage', CHANNEL_LABELS.own, CHANNEL_LABELS.link, CHANNEL_LABELS.agent, 'Total']],
        body: allRows.map(x => x.map(String)),
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 150 }, 1: { halign: 'center' }, 2: { halign: 'center' }, 3: { halign: 'center' }, 4: { halign: 'center', fontStyle: 'bold' } },
    });

    // Courses
    doc.addPage();
    y = 74;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(...rgb(PURPLE_DARK)); doc.text('By course', M, y);
    autoTable(doc, {
        ...common, startY: y + 8,
        head: [['Course', 'Registered', 'On their own', 'Agent link', 'By an agent', 'Started studying', 'Completed', 'Graduated']],
        body: r.by_course.length ? r.by_course.map(c => [tidyTitle(c.slug, c.title), c.registered.total, c.registered.own, c.registered.link, c.registered.agent, c.started.total, c.completed.total, c.graduated.total].map(String)) : [['No course activity in this period.', '', '', '', '', '', '', '']],
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 210 }, 1: { halign: 'center' }, 2: { halign: 'center' }, 3: { halign: 'center' }, 4: { halign: 'center' }, 5: { halign: 'center' }, 6: { halign: 'center' }, 7: { halign: 'center' } },
    });
    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 22;
    if (y > H - 140) { doc.addPage(); y = 74; }
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(...rgb(PURPLE_DARK)); doc.text('Agents', M, y);
    autoTable(doc, {
        ...common, startY: y + 8,
        head: [['Agent', 'Registered by them', 'Through their link', 'Registered, total', 'Accounts', 'Started', 'Completed', 'Graduated']],
        body: r.agents.length ? r.agents.map(a => [latin(a.name), a.registered_by_agent, a.registered_by_link, a.registered, a.account, a.started, a.completed, a.graduated].map(String)) : [['No agent activity in this period.', '', '', '', '', '', '', '']],
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 190 }, 1: { halign: 'center' }, 2: { halign: 'center' }, 3: { halign: 'center' }, 4: { halign: 'center' }, 5: { halign: 'center' }, 6: { halign: 'center' }, 7: { halign: 'center', fontStyle: 'bold' } },
    });

    // The people
    doc.addPage();
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(...rgb(PURPLE_DARK));
    doc.text(`People  (${people.length.toLocaleString('en-GB')})`, M, 74);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(95, 85, 125);
    doc.text('Every person and course that had something happen in this period. The Excel file has every detail, including notes and each stage date.', M, 87);
    autoTable(doc, {
        ...common, startY: 94, styles: { ...common.styles, fontSize: 7, cellPadding: 2.6 },
        head: [['#', 'Name', 'Phone', 'Email', 'Location', 'Course', 'Where now', 'How they came / registered by', 'Registered on']],
        body: people.map((p, i) => [
            String(i + 1), latin(p.name), latin(p.phone), latin(p.email), latin(p.location), latin(personCourse(p)), latin(p.status),
            latin(p.channel === 'agent' ? `By agent: ${p.registered_by || 'unknown'}` : p.channel === 'link' ? `Agent link: ${p.registered_by || 'unknown'}` : p.how),
            text(p.registered_at || p.account_at),
        ]),
        columnStyles: { 0: { cellWidth: 24, halign: 'center' }, 1: { cellWidth: 110, fontStyle: 'bold' }, 2: { cellWidth: 70 }, 3: { cellWidth: 129 }, 4: { cellWidth: 72 }, 5: { cellWidth: 100 }, 6: { cellWidth: 70 }, 7: { cellWidth: 120 }, 8: { cellWidth: 74 } },
        didParseCell: d => {
            if (d.section === 'body' && d.column.index === 6) {
                const fill = STATUS_FILL[people[d.row.index]?.status];
                if (fill) d.cell.styles.fillColor = rgb(fill);
            }
        },
    });

    // Footer on every page: confidential line and page numbers
    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
        doc.setPage(i);
        doc.setDrawColor(...rgb(GRID)); doc.setLineWidth(0.6); doc.line(M, H - 28, W - M, H - 28);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(120, 110, 150);
        doc.text('Welile School of AI  |  Confidential: contains personal details. Share only with people who need them.', M, H - 16);
        doc.text(`Page ${i} of ${pages}`, W - M, H - 16, { align: 'right' });
    }
    return doc.output('blob');
}
