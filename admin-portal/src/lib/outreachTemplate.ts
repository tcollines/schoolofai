// The "Weekly Outreach Template" workbook, rebuilt exactly (same sheets, columns, colours, dropdowns and Week check
// formulas), filled with real rows, and read back when an agent uploads a filled copy.
// The SAME file lives in frontend/src/lib/outreachTemplate.ts and admin-portal/src/lib/outreachTemplate.ts: change both.
// exceljs is loaded only when someone downloads or uploads, so the rest of the app stays light.

import { editPhone } from './ugPhone';
export type Row = Record<string, any>;
export interface OutreachData { people: Row[]; lessons: Row[]; requests: Row[] }
export interface BuildOptions {
    /** First day of the period (YYYY-MM-DD). For a weekly sheet this is the Monday. */
    from: string;
    /** Last day of the period (YYYY-MM-DD). */
    to: string;
    /** Add an "Agent" column after the template columns (the all-agents report). */
    withAgent?: boolean;
    /** Adds sheets before the template's own sheets (the desks' Numbers report puts its Summary first). */
    firstSheets?: (wb: any) => void;
    /** Adds sheets after the template's own sheets. */
    lastSheets?: (wb: any) => void;
}

export const LISTS: Record<string, string[]> = {
    yesno: ['Yes', 'No'],
    sex: ['F', 'M'],
    age: ['Under 18', '18-24', '25-34', '35-44', '45+'],
    channel: ['Field', 'Online - agent link', 'Online - self', 'HQ lesson', 'School visit', 'Company visit'],
    occupation: ['Student', 'Boda boda', 'Trader', 'Farmer', 'Salon / tailor / artisan', 'Teacher', 'Office worker', 'Unemployed', 'Other'],
    course: ['AI Fundamentals', 'Beyond the Classroom', 'Gemini for Work', 'Vibe Coding', 'Advanced Vibe Coding', 'Calling / phone basics', 'General sign up', 'Other'],
    mode: ['Field', 'Online', 'HQ'],
    rtype: ['rent', 'job', 'partnership'],
};
const LIST_ORDER = ['yesno', 'sex', 'age', 'channel', 'occupation', 'course', 'mode', 'rtype'];
const LIST_COL: Record<string, string> = Object.fromEntries(LIST_ORDER.map((k, i) => [k, String.fromCharCode(65 + i)]));
const listRef = (k: string) => `Lists!$${LIST_COL[k]}$2:$${LIST_COL[k]}$${LISTS[k].length + 1}`;

type Fmt = 'text' | 'date' | 'money' | 'num';
export interface Col { label: string; key: string; width: number; fmt?: Fmt; list?: string }

export const PEOPLE_COLS: Col[] = [
    { label: 'Learner ID', key: 'learner_id', width: 14, fmt: 'text' },
    { label: 'Full name *', key: 'name', width: 24 },
    { label: 'Phone *', key: 'phone', width: 14, fmt: 'text' },
    { label: 'Sex', key: 'sex', width: 6, list: 'sex' },
    { label: 'Age band', key: 'age_band', width: 10, list: 'age' },
    { label: 'Parent consent (under 18)', key: 'parent_consent', width: 12, list: 'yesno' },
    { label: 'District', key: 'district', width: 14 },
    { label: 'Sub-county', key: 'sub_county', width: 14 },
    { label: 'Village / cell', key: 'village', width: 16 },
    { label: 'GPS latitude', key: 'latitude', width: 11, fmt: 'num' },
    { label: 'GPS longitude', key: 'longitude', width: 11, fmt: 'num' },
    { label: 'Occupation', key: 'occupation', width: 18, list: 'occupation' },
    { label: 'Has smartphone', key: 'smartphone', width: 10, list: 'yesno' },
    { label: 'How reached', key: 'channel', width: 18, list: 'channel' },
    { label: 'Reached by (teacher / agent)', key: 'reached_by', width: 20 },
    { label: 'Date first reached', key: 'first_reached_on', width: 12, fmt: 'date' },
    { label: 'May Welile contact? *', key: 'consent', width: 11, list: 'yesno' },
    { label: 'What they learnt (own words)', key: 'learnt', width: 36 },
    { label: 'Tags (comma separated)', key: 'tags', width: 22 },
    { label: 'Feedback', key: 'feedback', width: 28 },
    { label: 'Account opened', key: 'account_opened', width: 10, list: 'yesno' },
    { label: 'Enrolled in a course', key: 'enrolled', width: 10, list: 'yesno' },
    { label: 'Completed course', key: 'completed', width: 10, list: 'yesno' },
    { label: 'Certificate no.', key: 'certificate_no', width: 13, fmt: 'text' },
    { label: 'Certificate date', key: 'certificate_date', width: 12, fmt: 'date' },
    { label: 'Now using AI for work', key: 'using_ai', width: 11, list: 'yesno' },
    { label: 'Got a job / gig', key: 'got_job', width: 10, list: 'yesno' },
    { label: 'Outcome / notes', key: 'outcome', width: 30 },
    { label: 'Needs follow-up', key: 'follow_up', width: 10, list: 'yesno' },
];
export const LESSON_COLS: Col[] = [
    { label: 'Learner ID', key: 'learner_id', width: 14, fmt: 'text' },
    { label: 'Phone (if no Learner ID)', key: 'phone', width: 14, fmt: 'text' },
    { label: 'Course *', key: 'course', width: 22, list: 'course' },
    { label: 'Lesson / topic', key: 'lesson', width: 26 },
    { label: 'Date taught *', key: 'date', width: 12, fmt: 'date' },
    { label: 'Where', key: 'mode', width: 10, list: 'mode' },
    { label: 'Teacher', key: 'teacher', width: 20 },
    { label: 'Quiz score (%)', key: 'quiz_score', width: 10, fmt: 'num' },
];
export const REQUEST_COLS: Col[] = [
    { label: 'Request ID', key: 'request_id', width: 12, fmt: 'text' },
    { label: 'Type *', key: 'type', width: 12, list: 'rtype' },
    { label: 'Full name *', key: 'name', width: 24 },
    { label: 'Phone *', key: 'phone', width: 14, fmt: 'text' },
    { label: 'Learner ID (if a learner)', key: 'learner_id', width: 14, fmt: 'text' },
    { label: 'District', key: 'district', width: 14 },
    { label: 'Area / village', key: 'area', width: 18 },
    { label: 'Monthly rent (UGX)', key: 'rent_amount', width: 14, fmt: 'money' },
    { label: 'Landlord name', key: 'landlord_name', width: 20 },
    { label: 'Landlord phone', key: 'landlord_phone', width: 14, fmt: 'text' },
    { label: 'Date of request', key: 'date', width: 12, fmt: 'date' },
    { label: 'Notes', key: 'note', width: 36 },
];

const EXAMPLE_PEOPLE: Row = {
    learner_id: 'EXAMPLE-1', name: 'Nakato Sarah', phone: '0772123456', sex: 'F', age_band: '18-24', district: 'Wakiso', sub_county: 'Kira',
    village: 'Kimwanyi', latitude: 0.3976, longitude: 32.6421, occupation: 'Student', smartphone: 'Yes', channel: 'Field',
    reached_by: 'Teacher: Okello John', first_reached_on: '2026-12-15', consent: 'Yes', learnt: 'Using ChatGPT to write a CV and a cover letter',
    tags: 'chatgpt, cv, jobs', feedback: 'Wants more lessons on phone', account_opened: 'Yes', enrolled: 'Yes', completed: 'No', using_ai: 'No',
    got_job: 'No', outcome: 'Will finish AI Fundamentals', follow_up: 'Yes',
};
const EXAMPLE_LESSON: Row = { learner_id: 'EXAMPLE-1', course: 'AI Fundamentals', lesson: 'Writing good prompts', date: '2026-12-15', mode: 'Field', teacher: 'Okello John', quiz_score: 80 };
const EXAMPLE_REQUEST: Row = {
    request_id: 'EXAMPLE-R1', type: 'rent', name: 'Wanenge Robert', phone: '0755597065', district: 'Kampala', area: 'Kisenyi', rent_amount: 250000,
    landlord_name: 'Mukasa Peter', landlord_phone: '0701234567', date: '2026-12-15', note: 'Rent due 1 Jan, two rooms',
};

const HOW_TO: [string, string][] = [
    ['The 3 sheets to fill', 'People (one row per person), Lessons (one row per lesson a person attended), Requests (rent, job, partnership).'],
    ['Each new week', "Keep last week's rows. Add new people at the bottom. For people already listed, update their row (more lessons, certificate, outcome). Never delete a row."],
    ['Learner ID', 'Your own ID for the person (e.g. SOA-00123). Keep it the same every week — it is how we know it is the same person.'],
    ['Phone', 'Ugandan mobile, e.g. 0772123456. For another country write + and the country code, e.g. +254712345678. One phone = one person. Do not reuse a phone for family members.'],
    ['Consent', "Ask: 'May Welile contact you later?' Put Yes or No. People with No are counted but never called."],
    ['Under 18', "Choose age band 'Under 18'. Without a parent's consent, leave the phone empty — we keep the name and school only."],
    ['Lessons', "Each row = one lesson on one date. 'Days taught' is worked out from the dates, so put every lesson."],
    ['Requests', 'Rent requests go to the Welile COO, then to Tenant Ops to start onboarding. Give phone, area and rent if known.'],
    ['Views', 'Do NOT put social media views here. Views are not people. Send them in your PDF report as before.'],
    ['Colours', 'Purple row = column names (do not change). Grey row under it = system name (do not change). Yellow row = example (leave it, it is ignored).'],
    ['Send', "Save the file as 'SoAI_Outreach_<week>.xlsx' and send to the COO office every Monday by 10:00."],
];

const PURPLE = 'FF5B2BC4';
const LAVENDER = 'FFEDE7F6';
const CREAM = 'FFFFF8E1';
const fill = (argb: string) => ({ type: 'pattern' as const, pattern: 'solid' as const, fgColor: { argb } });
const NUMFMT: Record<Fmt, string> = { text: '@', date: 'mm-dd-yy', money: '#,##0', num: 'General' };

/** A YYYY-MM-DD date as an Excel date (midnight, no time zone shift). */
const xlDate = (v: any): Date | null => {
    if (!v) return null;
    const m = String(v).match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
};
const cellValue = (c: Col, v: any) => {
    if (v === null || v === undefined || v === '') return null;
    if (c.key === 'phone' || c.key === 'landlord_phone') return editPhone(v);   // a foreign number keeps its +, so the file can be sent back
    if (c.fmt === 'date') return xlDate(v);
    if (c.fmt === 'num' || c.fmt === 'money') { const n = Number(v); return isFinite(n) ? n : String(v); }
    return String(v);
};

export const isWeek = (from: string, to: string) => {
    const f = new Date(from + 'T00:00:00Z'), t = new Date(to + 'T00:00:00Z');
    return f.getUTCDay() === 1 && (t.getTime() - f.getTime()) / 86400000 === 6;
};
export const templateFileName = (from: string, to: string, who?: string) =>
    `SoAI_Outreach_${from}${isWeek(from, to) || from === to ? '' : `_to_${to}`}${who ? `_${who.replace(/[^\w-]+/g, '-').replace(/-+/g, '-')}` : ''}.xlsx`;

/** The template workbook, filled with rows. Rows start at row 4 under the yellow example row, as in the template. */
export async function buildOutreachWorkbook(data: OutreachData, opts: BuildOptions): Promise<Blob> {
    const ExcelJS: any = (await import('exceljs')).default ?? (await import('exceljs'));
    const wb = new ExcelJS.Workbook();
    wb.creator = 'Welile School of AI';
    wb.created = new Date();
    opts.firstSheets?.(wb);
    const lastRow = Math.max(3003, 3 + data.people.length, 3 + data.lessons.length, 3 + data.requests.length);
    const week = isWeek(opts.from, opts.to);

    // How to fill ------------------------------------------------------------------------------------------------
    const how = wb.addWorksheet('How to fill', { views: [{ showGridLines: false }], pageSetup: { orientation: 'landscape', fitToHeight: 0 } });
    how.columns = [{ width: 3 }, { width: 34 }, { width: 90 }];
    how.getCell('B2').value = 'Welile School of AI — Weekly outreach list';
    how.getCell('B2').font = { bold: true, size: 16, color: { argb: PURPLE } };
    how.getRow(2).height = 21;
    how.getCell('B3').value = 'One list that grows every week. Welile counts each person once and works out the growth.';
    how.getCell('B3').font = { italic: true, size: 10, color: { argb: 'FF555555' } };
    how.getCell('B5').value = week ? 'Week starting (Monday)' : 'Period starting';
    how.getCell('B5').font = { bold: true, size: 11 };
    how.getCell('C5').value = xlDate(opts.from);
    how.getCell('C5').numFmt = 'mm-dd-yy';
    how.getCell('C5').font = { bold: true, size: 11, color: { argb: 'FF0000FF' } };
    how.getCell('C5').fill = fill('FFFFFF00');
    // The period's last day, used by the Week check formulas (for a week it is the Sunday, so they match the template).
    how.getCell('D5').value = xlDate(opts.to);
    how.getCell('D5').numFmt = 'mm-dd-yy';
    how.getCell('D5').font = { size: 9, color: { argb: 'FF777777' } };
    how.getCell('C6').value = week
        ? 'Change this each week. Example: 14/12/2026 for the week 14–20 Dec.'
        : 'Period start and (next to it) period end. Week check counts "this period" between them.';
    how.getCell('C6').font = { size: 9, color: { argb: 'FF777777' } };
    HOW_TO.forEach(([k, v], i) => {
        const r = 8 + i;
        how.getCell(`B${r}`).value = k;
        how.getCell(`B${r}`).font = { bold: true, size: 11 };
        how.getCell(`B${r}`).alignment = { vertical: 'top' };
        how.getCell(`C${r}`).value = v;
        how.getCell(`C${r}`).alignment = { vertical: 'top', wrapText: true };
        how.getRow(r).height = 30;
    });

    // Data sheets ------------------------------------------------------------------------------------------------
    const dataSheet = (name: string, cols: Col[], example: Row, rows: Row[], note: string) => {
        const ws = wb.addWorksheet(name, { views: [{ state: 'frozen', xSplit: 1, ySplit: 3, topLeftCell: 'B4' }], pageSetup: { orientation: 'landscape', fitToHeight: 0 } });
        const all = opts.withAgent ? [...cols, { label: 'Agent', key: 'agent', width: 20 } as Col] : cols;
        ws.columns = all.map(c => ({ width: c.width }));
        all.forEach((c, i) => {
            const col = i + 1;
            const h = ws.getCell(1, col);
            h.value = c.label; h.font = { bold: true, size: 11, color: { argb: 'FFFFFFFF' } }; h.fill = fill(PURPLE);
            h.alignment = { vertical: 'middle', wrapText: true };
            const s = ws.getCell(2, col);
            s.value = c.key; s.font = { size: 8, color: { argb: 'FF666666' } }; s.fill = fill(LAVENDER);
            const e = ws.getCell(3, col);
            if (c.key !== 'agent') e.value = cellValue(c, example[c.key]);
            e.font = { italic: true, size: 11, color: { argb: 'FF0000FF' } }; e.fill = fill(CREAM);
            if (c.fmt && c.fmt !== 'num') e.numFmt = NUMFMT[c.fmt];
            if (c.fmt && c.fmt !== 'num') ws.getColumn(col).numFmt = NUMFMT[c.fmt];
            if (c.list) ws.dataValidations.add(`${ws.getColumn(col).letter}3:${ws.getColumn(col).letter}${lastRow}`, {
                type: 'list', allowBlank: true, formulae: [listRef(c.list)], showErrorMessage: true, errorTitle: 'Not on the list', error: 'Pick from the list',
            });
        });
        ws.getRow(1).height = 42;
        const noteCell = ws.getCell(1, all.length + 2);
        noteCell.value = note; noteCell.font = { italic: true, size: 9, color: { argb: 'FF777777' } };
        rows.forEach((r, i) => {
            const row = ws.getRow(4 + i);
            all.forEach((c, j) => {
                const v = cellValue(c, r[c.key]);
                if (v !== null) row.getCell(j + 1).value = v;
                if (c.fmt && c.fmt !== 'num') row.getCell(j + 1).numFmt = NUMFMT[c.fmt];
            });
        });
        return ws;
    };
    dataSheet('People', PEOPLE_COLS, EXAMPLE_PEOPLE, data.people, '* = needed. One row per person. Keep adding each week.');

    // Week check ---------------------------------------------------------------------------------------------------
    const wc = wb.addWorksheet('Week check', { views: [{ showGridLines: false }], pageSetup: { orientation: 'landscape', fitToHeight: 0 } });
    wc.getColumn(2).width = 40; wc.getColumn(3).width = 14;
    wc.getCell('B2').value = 'Quick check before sending (works itself out)';
    wc.getCell('B2').font = { bold: true, size: 13, color: { argb: PURPLE } };
    wc.getRow(2).height = 16.8;
    const L = lastRow;
    const start = "'How to fill'!C5";
    const after = "'How to fill'!D5+1";
    const checks: [string, string, string][] = [
        ['People on the list (all weeks)', `COUNTA(People!B4:B${L})`, '#,##0'],
        [week ? 'New people this week' : 'New people this period', `COUNTIFS(People!P4:P${L},">="&${start},People!P4:P${L},"<"&${after})`, '#,##0'],
        [week ? 'Growth this week' : 'Growth this period', 'IFERROR(C5/(C4-C5),0)', '0.0%'],
        ['People with no phone', `COUNTIFS(People!B4:B${L},"<>",People!C4:C${L},"")`, '#,##0'],
        ['People who agreed to be contacted', `COUNTIF(People!Q4:Q${L},"Yes")`, '#,##0'],
        [week ? 'Lessons this week' : 'Lessons this period', `COUNTIFS(Lessons!E4:E${L},">="&${start},Lessons!E4:E${L},"<"&${after})`, '#,##0'],
        ['Certificates (all weeks)', `COUNTA(People!X4:X${L})`, '#,##0'],
        ['Rent requests (all)', `COUNTIF(Requests!B4:B${L},"rent")`, '#,##0'],
        ['Job requests (all)', `COUNTIF(Requests!B4:B${L},"job")`, '#,##0'],
        ['Partnership requests (all)', `COUNTIF(Requests!B4:B${L},"partnership")`, '#,##0'],
    ];
    checks.forEach(([label, f, fmt], i) => {
        const r = 4 + i;
        wc.getCell(`B${r}`).value = label;
        wc.getCell(`C${r}`).value = { formula: f };
        wc.getCell(`C${r}`).numFmt = fmt;
        wc.getCell(`C${r}`).font = { bold: true, size: 11 };
    });
    wc.getCell('B15').value = week
        ? 'Counts start from row 4, so the yellow example row is never counted. Growth = new this week ÷ people before this week.'
        : 'Counts start from row 4, so the yellow example row is never counted. Growth = new this period ÷ people before this period.';
    wc.getCell('B15').font = { italic: true, size: 9, color: { argb: 'FF777777' } };

    dataSheet('Lessons', LESSON_COLS, EXAMPLE_LESSON, data.lessons, '* = needed. One row per lesson per person. The person must be on the People sheet.');
    dataSheet('Requests', REQUEST_COLS, EXAMPLE_REQUEST, data.requests, '* = needed. Rent requests go to the COO for approval, then Tenant Ops.');

    // Lists ----------------------------------------------------------------------------------------------------------
    const ls = wb.addWorksheet('Lists', { pageSetup: { orientation: 'landscape', fitToHeight: 0 } });
    ls.columns = LIST_ORDER.map(() => ({ width: 24 }));
    LIST_ORDER.forEach((k, i) => {
        const h = ls.getCell(1, i + 1); h.value = k; h.font = { bold: true };
        LISTS[k].forEach((v, j) => { ls.getCell(j + 2, i + 1).value = v; });
    });

    opts.lastSheets?.(wb);
    wb.calcProperties = { fullCalcOnLoad: true };
    const buf = await wb.xlsx.writeBuffer();
    return new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

// ---- reading a filled template ------------------------------------------------------------------------------------
const ymd = (d: Date) => `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
const readCell = (v: any): any => {
    if (v === null || v === undefined) return null;
    if (v instanceof Date) return ymd(v);
    if (typeof v === 'object') {
        if ('result' in v) return readCell(v.result);
        if ('text' in v) return String(v.text);
        if ('richText' in v) return v.richText.map((t: any) => t.text).join('');
        if ('hyperlink' in v) return String(v.text ?? v.hyperlink);
        return null;
    }
    if (typeof v === 'string') return v.trim() || null;
    return v;
};

export interface ParsedSheet { people: Row[]; lessons: Row[]; requests: Row[]; warnings: string[] }

/** Reads People, Lessons and Requests from a filled template. Columns are found by the grey system-name row (row 2),
 *  so a file whose columns were moved still reads correctly. The yellow example row (row 3) is skipped. */
export async function parseOutreachWorkbook(file: ArrayBuffer): Promise<ParsedSheet> {
    const ExcelJS: any = (await import('exceljs')).default ?? (await import('exceljs'));
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(file);
    const warnings: string[] = [];
    const read = (name: string, cols: Col[], need: string): Row[] => {
        const ws = wb.getWorksheet(name);
        if (!ws) { warnings.push(`The file has no "${name}" sheet.`); return []; }
        const keys = new Set(cols.map(c => c.key));
        const map: Record<number, string> = {};
        ws.getRow(2).eachCell((cell: any, col: number) => { const k = String(readCell(cell.value) ?? '').trim(); if (keys.has(k)) map[col] = k; });
        if (!Object.values(map).includes(need)) { warnings.push(`The "${name}" sheet is missing its grey system-name row.`); return []; }
        const out: Row[] = [];
        ws.eachRow((row: any, r: number) => {
            if (r < 4) return;
            const o: Row = { _row: r };
            let any = false;
            for (const [col, k] of Object.entries(map)) {
                const v = readCell(row.getCell(Number(col)).value);
                if (v !== null && v !== '') { o[k] = typeof v === 'number' && cols.find(c => c.key === k)?.fmt === 'text' ? String(v) : v; any = true; }
            }
            if (any) out.push(o);
        });
        return out;
    };
    return {
        people: read('People', PEOPLE_COLS, 'name'),
        lessons: read('Lessons', LESSON_COLS, 'course'),
        requests: read('Requests', REQUEST_COLS, 'type'),
        warnings,
    };
}
