import React, { useState, useEffect } from 'react';
import { supabaseClient } from '../../lib/supabaseClient';
import { Plus, Edit2, Trash2, Mail, FileText, UserCheck, X, Loader, Copy, Check } from 'lucide-react';
import Pagination, { usePaged } from './Pagination';

interface Instructor {
    id: string;
    name: string;
    email: string;
    bio: string;
    avatar: string;
    courses_count: number;
}

const AdminInstructors: React.FC = () => {
    const [instructors, setInstructors] = useState<Instructor[]>([]);
    const instructorsPaged = usePaged(instructors);
    const [loading, setLoading] = useState(true);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleCopy = (id: string, text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };
    
    // Modal states
    const [isOpen, setIsOpen] = useState(false);
    const [editingInstructor, setEditingInstructor] = useState<Instructor | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form fields
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [bio, setBio] = useState('');
    const [avatar, setAvatar] = useState('');
    const [formError, setFormError] = useState<string | null>(null);

    const fetchInstructors = async () => {
        setLoading(true);
        try {
            // The optional `instructors` table does not exist in the live DB: its error is ignored (data is null).
            const [{ data: profilesData }, { data: coursesData }, instRes] = await Promise.all([
                supabaseClient.from('profiles').select('*'),
                supabaseClient.from('courses').select('id, instructor, instructor_email, instructor_avatar'),
                Promise.resolve(supabaseClient.from('instructors').select('*')).catch(() => ({ data: null }))
            ]);
            const instData = (instRes as any)?.data || [];

            const courseCountByEmail = new Map<string, number>();
            (coursesData || []).forEach((c: any) => {
                const emailKey = (c.instructor_email || '').trim().toLowerCase();
                if (emailKey) {
                    courseCountByEmail.set(emailKey, (courseCountByEmail.get(emailKey) || 0) + 1);
                }
            });

            const mergedByEmail = new Map<string, Instructor>();

            // 1. Add profiles with role INSTRUCTOR or ADMIN (or assigned to courses)
            (profilesData || []).forEach((p: any) => {
                const emailKey = (p.email || '').trim().toLowerCase();
                if (!emailKey) return;
                if (p.role === 'INSTRUCTOR' || p.role === 'ADMIN' || courseCountByEmail.has(emailKey)) {
                    const nameStr = p.full_name || p.fullName || emailKey.split('@')[0];
                    mergedByEmail.set(emailKey, {
                        id: p.id,
                        name: nameStr,
                        email: p.email,
                        bio: p.bio || '',
                        avatar: p.avatar_url || p.avatarUrl || nameStr.split(' ').map((n: string) => n[0]).join('').toUpperCase(),
                        courses_count: courseCountByEmail.get(emailKey) || 0
                    });
                }
            });

            // 2. Merge any records from instructors table if available
            (instData || []).forEach((inst: any) => {
                const emailKey = (inst.email || '').trim().toLowerCase();
                if (!emailKey) return;
                const existing = mergedByEmail.get(emailKey);
                mergedByEmail.set(emailKey, {
                    id: existing?.id || inst.id,
                    name: inst.name || existing?.name || emailKey.split('@')[0],
                    email: inst.email,
                    bio: inst.bio || existing?.bio || '',
                    avatar: inst.avatar || existing?.avatar || 'IN',
                    courses_count: courseCountByEmail.get(emailKey) ?? inst.courses_count ?? 0
                });
            });

            // 3. Also include any instructors referenced directly on courses
            (coursesData || []).forEach((c: any) => {
                const emailKey = (c.instructor_email || '').trim().toLowerCase();
                if (emailKey && !mergedByEmail.has(emailKey)) {
                    const nameStr = c.instructor || emailKey.split('@')[0];
                    mergedByEmail.set(emailKey, {
                        id: `course-inst-${c.id}`,
                        name: nameStr,
                        email: c.instructor_email,
                        bio: 'Course Instructor',
                        avatar: c.instructor_avatar || nameStr.split(' ').map((n: string) => n[0]).join('').toUpperCase(),
                        courses_count: courseCountByEmail.get(emailKey) || 1
                    });
                }
            });

            setInstructors(Array.from(mergedByEmail.values()));
        } catch (err) {
            console.error('Error fetching instructors:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInstructors();
    }, []);

    const handleOpenAdd = () => {
        setEditingInstructor(null);
        setName('');
        setEmail('');
        setBio('');
        setAvatar('');
        setFormError(null);
        setIsOpen(true);
    };

    const handleOpenEdit = (inst: Instructor) => {
        setEditingInstructor(inst);
        setName(inst.name);
        setEmail(inst.email);
        setBio(inst.bio);
        setAvatar(inst.avatar);
        setFormError(null);
        setIsOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to remove this instructor?')) return;
        try {
            const target = instructors.find(i => i.id === id);
            try { await supabaseClient.from('instructors').delete().eq('id', id); } catch { /* optional table */ }
            if (target?.email) {
                // Only demote instructors; never touch an ADMIN account.
                await supabaseClient
                    .from('profiles')
                    .update({ role: 'INDIVIDUAL' })
                    .eq('email', target.email.trim().toLowerCase())
                    .eq('role', 'INSTRUCTOR');
            }
            fetchInstructors();
        } catch (err) {
            console.error('Error deleting instructor:', err);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsSubmitting(true);
        setFormError(null);
        const cleanEmail = email.trim().toLowerCase();
        try {
            const { data: existingProf, error: profErr } = await supabaseClient
                .from('profiles')
                .select('id, role, full_name')
                .ilike('email', cleanEmail);

            if (profErr) {
                setFormError(profErr.message);
                return;
            }
            if (!existingProf || existingProf.length === 0) {
                setFormError('No account found for this email. The person must sign up on the student site first, then you can promote them.');
                return;
            }
            const prof = existingProf[0];
            const finalName = name.trim() || prof.full_name || cleanEmail.split('@')[0];
            const computedAvatar = avatar || finalName.split(' ').map((n: string) => n[0]).join('').toUpperCase();

            const update: any = { bio, avatar_url: computedAvatar, role: prof.role === 'ADMIN' ? 'ADMIN' : 'INSTRUCTOR' };
            if (name.trim()) update.full_name = name.trim();
            const { error: updErr } = await supabaseClient.from('profiles').update(update).eq('id', prof.id);
            if (updErr) {
                setFormError(updErr.message);
                return;
            }

            // Sync instructor details on any courses assigned to this email
            await supabaseClient
                .from('courses')
                .update({ instructor: finalName, instructor_avatar: computedAvatar })
                .eq('instructor_email', cleanEmail);

            // Best-effort sync with the optional instructors table (absent in the live DB; failures ignored)
            if (editingInstructor) {
                try {
                    await supabaseClient
                        .from('instructors')
                        .update({ name: finalName, email: cleanEmail, bio, avatar: computedAvatar })
                        .eq('id', editingInstructor.id);
                } catch { /* optional table */ }
            }
            setIsOpen(false);
            fetchInstructors();
        } catch (err: any) {
            console.error('Error saving instructor:', err);
            setFormError(err?.message || 'Could not save instructor.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white dark:bg-night-2/60 p-6 rounded-[26px]">
                <div>
                    <h1 className="m-0 text-[28px] font-extrabold tracking-[-0.02em] flex items-center gap-2">
                        <UserCheck className="text-violet-600 dark:text-violet-400" /> Instructor Setup
                    </h1>
                    <p className="text-stone-500 dark:text-slate-400 text-xs mt-1">
                        Register and manage instructors assigned to Welile School courses.
                    </p>
                </div>
                <button
                    onClick={handleOpenAdd}
                    className="bg-brand hover:bg-brand-mid text-white px-4 py-2 rounded-[14px] flex items-center gap-2 font-medium transition-colors cursor-pointer"
                >
                    <Plus size={18} /> Promote Instructor
                </button>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
                    <Loader className="animate-spin text-violet-400" size={32} />
                    <span className="text-sm font-medium">Loading instructors...</span>
                </div>
            ) : instructors.length === 0 ? (
                <div className="text-center py-16 text-stone-500 dark:text-slate-500 bg-white dark:bg-night-2/30 rounded-[26px] border-dashed">
                    No instructors found. Click "Promote Instructor" to get started.
                </div>
            ) : (
                <div ref={instructorsPaged.topRef}><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {instructorsPaged.rows.map((inst) => (
                        <div
                            key={inst.id}
                            className="bg-white dark:bg-night-2 hover:border-violet-500 rounded-[26px] p-6 hover:shadow-xl hover:transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[220px]"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-2xl -mr-12 -mt-12"></div>
                            
                            <div>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-[22px] bg-brand/25 border border-violet-500/30 text-violet-450 dark:text-violet-400 font-bold flex items-center justify-center text-lg shrink-0">
                                        {inst.avatar.length <= 3 ? inst.avatar : (
                                            <img src={inst.avatar} alt={inst.name} className="w-full h-full object-cover rounded-[22px]" />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-stone-900 dark:text-white leading-tight">{inst.name}</h3>
                                        <p className="text-xs text-stone-550 dark:text-slate-400 flex items-center gap-1.5 mt-1">
                                            <Mail size={12} className="text-stone-400 dark:text-slate-500" /> {inst.email}
                                        </p>
                                    </div>
                                </div>

                                <p className="text-xs text-stone-655 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4 bg-stone-50 dark:bg-night/40 p-3 rounded-[22px] border border-stone-100 dark:border-slate-850">
                                    {inst.bio || 'No bio provided for this instructor.'}
                                </p>


                            </div>

                            <div className="pt-4 border-t border-stone-100 dark:border-slate-800 flex items-center justify-between">
                                <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-stone-50 dark:bg-slate-850 border border-stone-150 dark:border-slate-800 text-stone-500 dark:text-slate-400 flex items-center gap-1">
                                    <FileText size={10} /> {inst.courses_count || 0} Courses
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleOpenEdit(inst)}
                                        className="p-2 hover:bg-stone-100 dark:hover:bg-slate-800 text-stone-400 hover:text-stone-900 dark:hover:text-white rounded-[14px] transition-colors cursor-pointer"
                                        title="Edit Details"
                                    >
                                        <Edit2 size={14} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(inst.id)}
                                        className="p-2 hover:bg-red-50 dark:hover:bg-red-950/40 text-stone-400 hover:text-red-500 rounded-[14px] transition-colors cursor-pointer"
                                        title="Delete"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <Pagination paged={instructorsPaged} />
                </div>
            )}

            {/* Add/Edit Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
                    <div className="bg-white dark:bg-night-2 w-full max-w-lg rounded-[26px] p-6 shadow-2xl relative z-10 animate-in zoom-in-95 duration-200 text-stone-900 dark:text-white max-h-[90vh] overflow-y-auto">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 dark:hover:text-white cursor-pointer"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-xl font-bold text-center mb-6 border-b border-stone-100 dark:border-slate-800 pb-3 text-stone-900 dark:text-white">
                            {editingInstructor ? 'Edit Instructor Details' : 'Promote Existing Account to Instructor'}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {!editingInstructor && (
                                <p className="text-xs text-stone-500 dark:text-slate-400 bg-stone-50 dark:bg-night/40 p-3 rounded-[22px] border border-stone-100 dark:border-slate-800">
                                    Enter the email of an account that has already signed up on the student site. Their role will be set to Instructor and they sign in with their existing password.
                                </p>
                            )}
                            {formError && (
                                <div className="text-xs font-medium text-red-600 dark:text-red-300 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/40 p-3 rounded-[22px]">{formError}</div>
                            )}
                            <div>
                                <label className="block text-xs font-bold text-stone-605 dark:text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                                <input
                                    type="text"
                                    required={!!editingInstructor}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder={editingInstructor ? "Sarah Jenkins" : "Optional: updates their display name"}
                                    className="w-full bg-stone-50 dark:bg-night border border-stone-200 dark:border-slate-800 rounded-[14px] px-4 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-brand"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-stone-605 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="sarah.jenkins@schoolofai.edu"
                                    className="w-full bg-stone-50 dark:bg-night border border-stone-200 dark:border-slate-800 rounded-[14px] px-4 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-brand"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-stone-650 dark:text-slate-400 uppercase tracking-wider mb-2">Avatar Initials / Image URL (Optional)</label>
                                <input
                                    type="text"
                                    value={avatar}
                                    onChange={(e) => setAvatar(e.target.value)}
                                    placeholder="e.g. SJ or https://..."
                                    className="w-full bg-stone-50 dark:bg-night border border-stone-200 dark:border-slate-800 rounded-[14px] px-4 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-brand"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-stone-605 dark:text-slate-400 uppercase tracking-wider mb-2">Biography</label>
                                <textarea
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    placeholder="Brief professional background description..."
                                    rows={4}
                                    className="w-full bg-stone-50 dark:bg-night border border-stone-200 dark:border-slate-800 rounded-[14px] px-4 py-2.5 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-brand resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 mt-4 bg-brand hover:bg-brand-mid text-white font-bold rounded-[14px] transition-all cursor-pointer shadow-lg shadow-violet-900/20 disabled:opacity-50"
                            >
                                {isSubmitting ? 'Saving...' : editingInstructor ? 'Save Changes' : 'Promote to Instructor'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminInstructors;
