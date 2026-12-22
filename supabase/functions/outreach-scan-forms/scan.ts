// What the model is asked, the shape it must answer in, and the clean-up of its answer. Shared with the local test.
export const SCAN_PROMPT = `These are photos of paper registration forms filled in by hand by Welile School of AI field agents in Uganda.
Each form lists people. For every person written on the forms, return:
- name: the full name as written (fix only obvious letter-case; do not invent names)
- phone: the phone number, digits only as written (Ugandan numbers usually start 07 and have 10 digits, or 256...)
- smartphone: "Yes" if the box for having a smartphone is ticked, "No" if the "no smartphone" box is ticked or the yes box is clearly empty while others are ticked, "Unknown" if you cannot tell
- sex: "F" or "M" only if written or ticked, else "Unknown"
- district, village, occupation: only if written for that person, else ""
- photo: the number of the photo the person is on (1, 2, ...)
- unclear: true if any part of the name or phone is hard to read, so the agent checks it
Skip blank rows, headings, example rows and signatures. Do not guess a phone digit: if a digit is unreadable, put "?" in its place and set unclear true.`;

export const SCAN_SCHEMA = {
    type: 'OBJECT',
    properties: {
        people: {
            type: 'ARRAY',
            items: {
                type: 'OBJECT',
                properties: {
                    name: { type: 'STRING' }, phone: { type: 'STRING' }, smartphone: { type: 'STRING', enum: ['Yes', 'No', 'Unknown'] },
                    sex: { type: 'STRING', enum: ['F', 'M', 'Unknown'] }, district: { type: 'STRING' }, village: { type: 'STRING' }, occupation: { type: 'STRING' },
                    photo: { type: 'INTEGER' }, unclear: { type: 'BOOLEAN' },
                },
                required: ['name', 'phone', 'smartphone', 'unclear'],
            },
        },
    },
    required: ['people'],
};

export interface ScannedPerson { name: string; phone: string; smartphone: string; sex: string; district: string; village: string; occupation: string; photo: number; unclear: boolean }

export function cleanPeople(raw: unknown): ScannedPerson[] {
    const list = (raw as { people?: unknown[] })?.people;
    if (!Array.isArray(list)) return [];
    const s = (v: unknown, max = 120) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
    return list.slice(0, 400).map((p) => {
        const r = p as Record<string, unknown>;
        const phone = s(r.phone, 20).replace(/[^\d?+]/g, '');
        return {
            name: s(r.name), phone,
            smartphone: ['Yes', 'No'].includes(String(r.smartphone)) ? String(r.smartphone) : 'Unknown',
            sex: ['F', 'M'].includes(String(r.sex)) ? String(r.sex) : 'Unknown',
            district: s(r.district, 60), village: s(r.village, 80), occupation: s(r.occupation, 60),
            photo: Number(r.photo) || 1,
            unclear: !!r.unclear || phone.includes('?') || (phone !== '' && !/^((\+?256|0)[1-9]\d{8}|7\d{8})$/.test(phone)),   // not a full Uganda number
        };
    }).filter(p => p.name.length >= 2 || p.phone.replace(/\D/g, '').length >= 9);
}
