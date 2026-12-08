import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Loader2, Lock } from 'lucide-react';
import { ExamStart, completionState, startFinalExam, submitFinalExam } from '../../src/lib/learnApi';
import { useLearn } from './learnContext';
import QuizView, { GradeResult } from './QuizView';
import { BTN_PRIMARY, CARD, MUTED } from './learnUi';

/** The final assessment is served and marked by the server, so the answers are never in the browser. */
const FinalExam: React.FC = () => {
    const { uid, progress, refresh, cert, def } = useLearn();
    const { COURSE, REQUIRED_ITEM_IDS, findItem } = def;
    const base = `/learn/${COURSE.slug}`;
    const state = completionState(progress, uid, COURSE.slug);

    const [exam, setExam] = useState<ExamStart | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [round, setRound] = useState(0);
    const [justPassed, setJustPassed] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            setExam(await startFinalExam(COURSE.slug));
        } catch (e: any) {
            setExam(null);
            setError(e?.message || 'Could not load the final assessment.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (state.allItemsDone && !state.finalPassed) void load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [uid, state.allItemsDone, state.finalPassed]);

    if (!state.allItemsDone && !state.finalPassed) {
        return (
            <div className="max-w-xl mx-auto px-4 py-10 my-6 text-center rounded-[24px] bg-white dark:bg-night-2">
                <Lock className="mx-auto text-stone-400" size={40} />
                <h1 className="text-2xl font-extrabold tracking-[-0.02em] mt-4">The final assessment is locked</h1>
                <p className={`mt-2 ${MUTED}`}>Complete every lesson and pass each module quiz first. You have finished {state.done} of {state.total} items.</p>
                {(() => {
                    // Say exactly what is left, so nobody has to guess which lessons did not count
                    const left = REQUIRED_ITEM_IDS.filter(id => id !== 'final' && progress[id]?.status !== 'completed').map(id => findItem(id)).filter(Boolean) as { id: string; title: string; kind: string }[];
                    if (!left.length) return null;
                    return (
                        <div className="mt-5 text-left">
                            <p className="m-0 mb-2 text-sm font-bold">Still to finish ({left.length}):</p>
                            <ul className="m-0 p-0 list-none max-h-[320px] overflow-y-auto space-y-1.5">
                                {left.map(it => (
                                    <li key={it.id}>
                                        <Link to={`${base}/item/${it.id}`} className="no-underline flex items-center justify-between gap-3 rounded-[12px] bg-stone-50 dark:bg-night px-3 min-h-[44px] text-sm font-semibold">
                                            <span className="truncate">{it.title}</span>
                                            <span className={`shrink-0 text-xs ${MUTED}`}>{it.kind === 'video' ? 'Watch to the end' : it.kind === 'reading' ? 'Mark as complete' : 'Quiz'}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <p className={`mt-3 mb-0 text-xs ${MUTED}`}>A video counts when you play it on its own lesson page until at least 90% is watched. Keep the screen on, and avoid Data saver or Audio only for that lesson.</p>
                        </div>
                    );
                })()}
                <Link to={base} className={`${BTN_PRIMARY} mt-6`}>Back to the course</Link>
            </div>
        );
    }

    if ((state.finalPassed || exam?.passed) && !justPassed) {
        return (
            <div className="max-w-xl mx-auto px-4 py-10 my-6 text-center rounded-[24px] bg-white dark:bg-night-2">
                <Award className="mx-auto text-brand" size={44} />
                <h1 className="text-3xl font-extrabold tracking-[-0.02em] mt-4">You passed the final assessment</h1>
                <p className={`mt-2 ${MUTED}`}>{cert ? 'Your certificate is ready.' : 'One last step: confirm your name and collect your certificate.'}</p>
                <Link to={`${base}/certificate`} className={`${BTN_PRIMARY} mt-6`}>{cert ? 'View certificate' : 'Get your certificate'}</Link>
            </div>
        );
    }

    if (loading || (!exam && !error)) {
        return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-brand" aria-label="Loading the assessment" /></div>;
    }

    if (error || !exam || !exam.attemptId) {
        return (
            <div className="max-w-xl mx-auto px-4 py-10 my-6 text-center rounded-[24px] bg-white dark:bg-night-2">
                <Lock className="mx-auto text-stone-400" size={40} />
                <h1 className="text-2xl font-extrabold tracking-[-0.02em] mt-4">Final assessment</h1>
                <p className={`mt-2 ${MUTED}`}>{error || 'The final assessment is not available right now.'}</p>
                <button onClick={() => void load()} className={`${BTN_PRIMARY} mt-6`}>Try again</button>
            </div>
        );
    }

    const attemptId = exam.attemptId;
    const grade = async (answers: Record<string, number>): Promise<GradeResult> => {
        const r = await submitFinalExam(attemptId, answers);
        return { score: r.score, total: r.total, pct: r.pct, passed: r.passed, wrongIds: r.wrongIds, review: r.review };
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
            <div className={`${CARD} p-5 mb-6`}>
                <p className="font-semibold">Before you begin</p>
                <ul className={`mt-2 text-sm space-y-1 ${MUTED} list-disc list-inside`}>
                    <li>{exam.questions.length} questions, {exam.passMark}% to pass.</li>
                    <li>You can try {exam.attemptsAllowed} times in 24 hours. Each try has a fresh set of questions.</li>
                    <li>This is attempt {exam.attemptsUsed} of {exam.attemptsAllowed} in the last 24 hours.</li>
                    <li>If you refresh the page you will keep the same questions.</li>
                </ul>
            </div>

            <QuizView
                key={`${attemptId}-${round}`}
                heading="Final assessment"
                questions={exam.questions}
                passMark={exam.passMark}
                grade={grade}
                onRetry={() => { setRound(r => r + 1); void load(); }}
                onPassed={() => { setJustPassed(true); void refresh(); }}
                passedLabel="You passed the final assessment! Review your answers below, then collect your certificate."
            />
            {justPassed && (
                <div className="mt-6">
                    <Link to={`${base}/certificate`} className={BTN_PRIMARY}><Award size={18} /> Get your certificate</Link>
                </div>
            )}
        </div>
    );
}

export default FinalExam;
