import { supabase } from './supabaseClient';
import { getReferral, claimStoredReferral } from './acquisition';
import { COURSE } from '../content/aiFundamentals';
import { courseDefOrDefault } from '../content/courses';

/**
 * Data layer for the free course.
 * Every write goes to localStorage first (works offline / before the database migration is applied)
 * and is then synced to Supabase on a best-effort basis. Server data wins when both exist.
 */

export interface ItemProgress {
    status: 'in_progress' | 'completed';
    seconds: number;
    last: number;
    completedAt?: string;
}
export type ProgressMap = Record<string, ItemProgress>;

export interface QuizAttempt {
    quizId: string;
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
    at: string;
}

export interface Certificate {
    id: string;
    name: string;
    courseTitle: string;
    issuedAt: string;
    status: 'valid' | 'revoked';
}

const SLUG = COURSE.slug;
const k = (uid: string, part: string, slug: string = SLUG) => `welile_learn_${slug}_${part}_${uid}`;

const readJson = <T,>(key: string, fallback: T): T => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? (JSON.parse(raw) as T) : fallback;
    } catch { return fallback; }
};
const writeJson = (key: string, value: unknown) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
};

/** True when the table/function does not exist yet (migration not applied) or the network is down. */
const isBackendMissing = (err: any): boolean => {
    if (!err) return false;
    const code = String(err.code || '');
    const msg = String(err.message || '').toLowerCase();
    return ['PGRST202', 'PGRST205', '42P01', '42883'].includes(code)
        || msg.includes('could not find') || msg.includes('does not exist')
        || msg.includes('failed to fetch') || msg.includes('network');
};

const device = () => (/Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop');

// ----------------------------------------------------------------------------
// Events (analytics)
// ----------------------------------------------------------------------------
export async function recordEvent(uid: string, eventType: string, itemId?: string, payload?: Record<string, unknown>, slug: string = SLUG) {
    try {
        await supabase.from('learn_events').insert({
            user_id: uid, course_slug: slug, event_type: eventType, item_id: itemId || null, payload: payload || null, device: device()
        });
    } catch { /* analytics must never break learning */ }
}

// ----------------------------------------------------------------------------
// Enrolment
// ----------------------------------------------------------------------------
export async function ensureEnrolled(uid: string, userMetadata?: Record<string, any> | null, slug: string = SLUG) {
    const flag = k(uid, 'enrolled', slug);
    const ref = getReferral()?.code || userMetadata?.ref_code || null;
    const source = ref ? 'staff_link' : (userMetadata?.signup_source || 'website');
    try {
        const { error } = await supabase.rpc('learn_enroll', { p_course: slug, p_ref: ref, p_source: source });
        if (!error) {
            if (!localStorage.getItem(flag)) void recordEvent(uid, 'enrolled', undefined, undefined, slug);
            localStorage.setItem(flag, '1');
            await claimStoredReferral(userMetadata);
            return;
        }
        if (!isBackendMissing(error)) console.warn('learn_enroll failed', error.message);
    } catch { /* offline */ }
    try { localStorage.setItem(flag, '1'); } catch { /* ignore */ }
}

// ----------------------------------------------------------------------------
// Progress
// ----------------------------------------------------------------------------
export async function loadProgress(uid: string, slug: string = SLUG): Promise<ProgressMap> {
    const local = readJson<ProgressMap>(k(uid, 'progress', slug), {});
    try {
        const { data, error } = await supabase
            .from('learn_progress')
            .select('item_id,status,seconds_watched,last_position,completed_at')
            .eq('user_id', uid).eq('course_slug', slug);
        if (error) return local;
        const merged: ProgressMap = { ...local };
        const toPush: any[] = [];
        (data || []).forEach((r: any) => {
            const existing = merged[r.item_id];
            // completed beats in_progress; otherwise keep the larger watch time
            if (!existing || (r.status === 'completed' && existing.status !== 'completed') || r.seconds_watched > existing.seconds) {
                merged[r.item_id] = { status: r.status, seconds: r.seconds_watched, last: r.last_position, completedAt: r.completed_at || undefined };
            }
        });
        const serverIds = new Set((data || []).map((r: any) => r.item_id));
        // The final assessment is recorded by the server only: never trust (or push) a local "final" flag
        if (!serverIds.has('final')) delete merged['final'];
        Object.entries(local).forEach(([id, p]) => {
            if (id === 'final') return;
            const serverRow = (data || []).find((r: any) => r.item_id === id);
            if (!serverIds.has(id) || (p.status === 'completed' && serverRow?.status !== 'completed')) {
                toPush.push(toRow(uid, id, p, slug));
            }
        });
        if (toPush.length) await supabase.from('learn_progress').upsert(toPush, { onConflict: 'user_id,course_slug,item_id' });
        writeJson(k(uid, 'progress', slug), merged);
        return merged;
    } catch { return local; }
}

const toRow = (uid: string, itemId: string, p: ItemProgress, slug: string = SLUG) => ({
    user_id: uid,
    course_slug: slug,
    item_id: itemId,
    module_id: courseDefOrDefault(slug).moduleOfItem(itemId)?.id || itemId.split('-')[0],
    status: p.status,
    seconds_watched: Math.round(p.seconds || 0),
    last_position: Math.round(p.last || 0),
    completed_at: p.status === 'completed' ? (p.completedAt || new Date().toISOString()) : null,
    updated_at: new Date().toISOString()
});

export async function saveItemProgress(uid: string, itemId: string, patch: Partial<ItemProgress>, slug: string = SLUG): Promise<ProgressMap> {
    const all = readJson<ProgressMap>(k(uid, 'progress', slug), {});
    const prev = all[itemId];
    const wasCompleted = prev?.status === 'completed';
    const next: ItemProgress = {
        status: wasCompleted ? 'completed' : (patch.status || prev?.status || 'in_progress'),
        seconds: Math.max(prev?.seconds || 0, patch.seconds || 0),
        last: patch.last ?? prev?.last ?? 0,
        completedAt: prev?.completedAt || (patch.status === 'completed' ? new Date().toISOString() : undefined)
    };
    all[itemId] = next;
    writeJson(k(uid, 'progress', slug), all);
    try {
        await supabase.from('learn_progress').upsert(toRow(uid, itemId, next, slug), { onConflict: 'user_id,course_slug,item_id' });
    } catch { /* synced on next load */ }
    window.dispatchEvent(new Event('learn-progress-update'));
    if (!prev) void recordEvent(uid, 'lesson_started', itemId, undefined, slug);
    if (next.status === 'completed' && !wasCompleted) void recordEvent(uid, 'lesson_completed', itemId, undefined, slug);
    return all;
}

// ----------------------------------------------------------------------------
// Quiz attempts
// ----------------------------------------------------------------------------
export function loadAttempts(uid: string, slug: string = SLUG): QuizAttempt[] {
    return readJson<QuizAttempt[]>(k(uid, 'attempts', slug), []);
}

export async function submitAttempt(uid: string, quizId: string, score: number, total: number, passMark: number, answers: unknown, slug: string = SLUG): Promise<QuizAttempt> {
    const percentage = Math.round((score / total) * 100);
    const attempt: QuizAttempt = { quizId, score, total, percentage, passed: percentage >= passMark, at: new Date().toISOString() };
    const list = loadAttempts(uid, slug);
    list.push(attempt);
    writeJson(k(uid, 'attempts', slug), list);
    try {
        await supabase.from('learn_quiz_attempts').insert({
            user_id: uid, course_slug: slug, quiz_id: quizId, score, total, percentage, passed: attempt.passed, answers
        });
    } catch { /* offline */ }
    void recordEvent(uid, 'quiz_submitted', quizId, { percentage, passed: attempt.passed }, slug);
    return attempt;
}

export function bestScore(uid: string, quizId: string, slug: string = SLUG): number | null {
    const scores = loadAttempts(uid, slug).filter(a => a.quizId === quizId).map(a => a.percentage);
    return scores.length ? Math.max(...scores) : null;
}

// ----------------------------------------------------------------------------
// Completion + certificate
// ----------------------------------------------------------------------------
export function completionState(progress: ProgressMap, _uid?: string, slug: string = SLUG) {
    const required = courseDefOrDefault(slug).REQUIRED_ITEM_IDS.filter(id => id !== 'final');
    const done = required.filter(id => progress[id]?.status === 'completed').length;
    // "final" is only ever marked complete by the server after it has marked the assessment
    const finalPassed = progress['final']?.status === 'completed';
    return { done, total: required.length, allItemsDone: done === required.length, finalPassed, pct: Math.round(((done + (finalPassed ? 1 : 0)) / (required.length + 1)) * 100) };
}

export async function loadCertificate(uid: string, slug: string = SLUG): Promise<Certificate | null> {
    try {
        const { data, error } = await supabase
            .from('learn_certificates').select('*').eq('user_id', uid).eq('course_slug', slug).maybeSingle();
        if (!error && data) {
            return { id: data.id, name: data.name_on_certificate, courseTitle: data.course_title, issuedAt: data.issued_at, status: data.status };
        }
    } catch { /* fall through */ }
    return readJson<Certificate | null>(k(uid, 'certificate', slug), null);
}

export async function issueCertificate(uid: string, name: string, slug: string = SLUG): Promise<Certificate> {
    // make sure the server has the latest progress before it verifies completion
    await loadProgress(uid, slug);
    const { data, error } = await supabase.rpc('issue_certificate', { p_course: slug, p_name: name });
    if (error) {
        const msg = error.message || '';
        if (/final assessment not passed/i.test(msg)) throw new Error('Pass the final assessment first.');
        if (/course not complete/i.test(msg)) throw new Error('Complete every lesson and module quiz first.');
        if (isBackendMissing(error)) throw new Error('Certificates are issued online. Please check your connection and try again.');
        throw new Error(msg || 'Could not issue the certificate.');
    }
    const row: any = Array.isArray(data) ? data[0] : data;
    const cert: Certificate = { id: row.id, name: row.name_on_certificate, courseTitle: row.course_title, issuedAt: row.issued_at, status: row.status };
    writeJson(k(uid, 'certificate', slug), cert);
    void recordEvent(uid, 'certificate_issued', undefined, { id: cert.id }, slug);
    return cert;
}

export async function saveRating(uid: string, rating: number, comment: string, slug: string = SLUG) {
    writeJson(k(uid, 'rating', slug), { rating, comment });
    try {
        await supabase.from('learn_ratings').upsert({ user_id: uid, course_slug: slug, rating, comment: comment || null }, { onConflict: 'user_id,course_slug' });
    } catch { /* offline */ }
}
export const loadRating = (uid: string, slug: string = SLUG) => readJson<{ rating: number; comment: string } | null>(k(uid, 'rating', slug), null);

export async function verifyCertificate(id: string): Promise<{ name: string; courseTitle: string; issuedAt: string; status: string } | null> {
    try {
        const { data, error } = await supabase.rpc('verify_certificate', { p_id: id });
        if (error) return null;
        const row: any = Array.isArray(data) ? data[0] : data;
        if (!row) return null;
        return { name: row.name_on_certificate, courseTitle: row.course_title, issuedAt: row.issued_at, status: row.status };
    } catch { return null; }
}

// ----------------------------------------------------------------------------
// Live sessions
// ----------------------------------------------------------------------------
export interface LiveSession {
    id: string;
    title: string;
    description?: string;
    host_name?: string;
    module_id?: string;
    starts_at: string;
    ends_at: string;
    meet_link?: string;
    recording_url?: string;
}
export async function loadLiveSessions(slug: string = SLUG): Promise<LiveSession[]> {
    try {
        const { data, error } = await supabase
            .from('live_sessions').select('*').eq('course_slug', slug).eq('is_published', true)
            .order('starts_at', { ascending: true });
        if (error) return [];
        return (data || []) as LiveSession[];
    } catch { return []; }
}

// ----------------------------------------------------------------------------
// Final assessment: questions are served, and answers are marked, ON THE SERVER
// ----------------------------------------------------------------------------
export interface ExamQuestion { id: string; text: string; options: string[]; }
export interface ExamStart {
    passed: boolean;
    attemptId?: string;
    questions: ExamQuestion[];
    attemptsUsed: number;
    attemptsAllowed: number;
    passMark: number;
}
export interface ExamResult {
    score: number;
    total: number;
    pct: number;
    passed: boolean;
    wrongIds: string[];
    review?: { id: string; correct: number; explanation: string }[];
}

const friendlyExamError = (msg: string, missing: boolean): string => {
    if (missing) return 'The final assessment is not available yet. Please check back soon.';
    if (/attempt limit/i.test(msg)) return 'You have used all your attempts for today. Come back in 24 hours.';
    if (/complete every lesson/i.test(msg)) return 'Complete every lesson and module quiz first.';
    return msg || 'Could not load the final assessment. Please try again.';
};

export async function startFinalExam(slug: string = SLUG): Promise<ExamStart> {
    const { data, error } = await supabase.rpc('get_final_exam', { p_course: slug });
    if (error) throw new Error(friendlyExamError(error.message || '', isBackendMissing(error)));
    const d: any = data || {};
    return {
        passed: !!d.passed,
        attemptId: d.attempt_id,
        questions: d.questions || [],
        attemptsUsed: d.attempts_used ?? 0,
        attemptsAllowed: d.attempts_allowed ?? COURSE.finalAttemptsPer24h,
        passMark: d.pass_mark ?? COURSE.passFinal
    };
}

export async function submitFinalExam(attemptId: string, answers: Record<string, number>): Promise<ExamResult> {
    const { data, error } = await supabase.rpc('submit_final_exam', { p_attempt: attemptId, p_answers: answers });
    if (error) throw new Error(friendlyExamError(error.message || '', isBackendMissing(error)));
    const d: any = data;
    return { score: d.score, total: d.total, pct: d.percentage, passed: d.passed, wrongIds: d.wrong || [], review: d.review || undefined };
}

// ----------------------------------------------------------------------------
// Per-lesson rating. Reuses learn_ratings (PK user_id + course_slug) by storing the lesson in the slug
// as "<course>#<item_id>", so the course-level rating row and its stats are untouched.
// ----------------------------------------------------------------------------
export const lessonRatingSlug = (itemId: string, slug: string = SLUG) => `${slug}#${itemId}`;

export async function saveLessonRating(uid: string, itemId: string, rating: number, comment: string, slug: string = SLUG) {
    writeJson(k(uid, `lessonrating_${itemId}`, slug), { rating, comment });
    try {
        await supabase.from('learn_ratings').upsert(
            { user_id: uid, course_slug: lessonRatingSlug(itemId, slug), rating, comment: comment.trim() || null },
            { onConflict: 'user_id,course_slug' }
        );
    } catch { /* offline: the local copy is kept */ }
}

export async function loadLessonRating(uid: string, itemId: string, slug: string = SLUG): Promise<{ rating: number; comment: string } | null> {
    const local = readJson<{ rating: number; comment: string } | null>(k(uid, `lessonrating_${itemId}`, slug), null);
    try {
        const { data, error } = await supabase.from('learn_ratings').select('rating,comment')
            .eq('user_id', uid).eq('course_slug', lessonRatingSlug(itemId, slug)).maybeSingle();
        if (!error && data) return { rating: data.rating, comment: data.comment || '' };
    } catch { /* fall through to local */ }
    return local;
}

// ----------------------------------------------------------------------------
// Lesson Q&A (tables learn_questions / learn_answers; see migration 20261112000000_learn_qa.sql)
// ----------------------------------------------------------------------------
export interface LessonAnswer { id: string; body: string; author_name: string | null; created_at: string; }
export interface LessonQuestion {
    id: string;
    user_id: string;
    asker_name: string | null;
    body: string;
    is_public: boolean;
    created_at: string;
    answers: LessonAnswer[];
}

/** Returns the learner's own questions plus public ones for this lesson. `missing` = migration not applied yet. */
export async function loadQuestions(itemId: string, slug: string = SLUG): Promise<{ questions: LessonQuestion[]; missing: boolean }> {
    try {
        const { data, error } = await supabase
            .from('learn_questions')
            .select('id,user_id,asker_name,body,is_public,created_at,learn_answers(id,body,author_name,created_at)')
            .eq('course_slug', slug).eq('item_id', itemId)
            .order('created_at', { ascending: false }).limit(100);
        if (error) return { questions: [], missing: isBackendMissing(error) };
        const questions = ((data || []) as any[]).map(q => ({
            ...q,
            answers: ((q.learn_answers || []) as LessonAnswer[]).slice().sort((a, b) => a.created_at.localeCompare(b.created_at))
        })) as LessonQuestion[];
        return { questions, missing: false };
    } catch { return { questions: [], missing: true }; }
}

export async function askQuestion(uid: string, itemId: string, askerName: string, body: string, slug: string = SLUG): Promise<boolean> {
    try {
        const { error } = await supabase.from('learn_questions').insert({
            user_id: uid, course_slug: slug, item_id: itemId, asker_name: askerName || null, body: body.trim()
        });
        if (error) return false;
        void recordEvent(uid, 'question_asked', itemId, undefined, slug);
        return true;
    } catch { return false; }
}
