import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Building2,
    Users,
    Mail,
    Phone,
    Globe,
    Edit3,
    UserPlus,
    CheckCircle2,
    Clock,
    BookOpen,
    TrendingUp,
    Download,
    Search,
    RefreshCw,
    Award,
    MoreHorizontal,
    Trash2,
    Send,
    Shield,
    Sparkles,
    AlertCircle,
    ArrowUpRight
} from 'lucide-react';
import { CorporateBrandingModal } from './CorporateBrandingModal';
import { InviteMembersModal } from './InviteMembersModal';
import { formatAmount } from '../../src/lib/currency';
import { Pagination, usePaged } from '../ui/Pagination';
import { DetailGrid, RecordRow } from '../ui/Compact';

interface CorporateDashboardProps {
    user?: any;
}

export const CorporateDashboard: React.FC<CorporateDashboardProps> = ({ user }) => {
    const navigate = useNavigate();

    const [organization, setOrganization] = useState<any>(null);
    const [seats, setSeats] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterTab, setFilterTab] = useState<'all' | 'active' | 'pending'>('all');
    
    const [isBrandingModalOpen, setIsBrandingModalOpen] = useState(false);
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
    const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

    const fetchCorporateData = async () => {
        try {
            setLoading(true);
            const userEmail = user?.email || localStorage.getItem('auth_logged_in_email') || localStorage.getItem('logged_in_email') || '';
            const userId = user?.id || localStorage.getItem('auth_logged_in_id') || '';
            const userName = user?.name || '';

            const res = await fetch(`/api/corporate/seats?userId=${encodeURIComponent(userId)}&userEmail=${encodeURIComponent(userEmail)}&userName=${encodeURIComponent(userName)}`);
            const data = await res.json();

            if (data.success && data.organization) {
                setOrganization(data.organization);
                setSeats(data.seats || []);
                if (data.organization?.name && data.organization.name !== 'Corporate Partner') {
                    if (userId) localStorage.setItem(`user_company_name_${userId}`, data.organization.name);
                    localStorage.setItem('user_company_name', data.organization.name);
                    localStorage.setItem('user_plan', 'corporate');
                    window.dispatchEvent(new Event('profile-update'));
                }
            } else {
                setOrganization(null);
                setSeats([]);
            }
        } catch (err) {
            console.error('Error fetching corporate data:', err);
            setOrganization(null);
            setSeats([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCorporateData();
    }, [user]);

    const handleResendInvite = async (memberId: string) => {
        setActionLoadingId(memberId);
        try {
            const res = await fetch('/api/corporate/invite/resend', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    orgId: organization?.id,
                    memberId
                })
            });
            const data = await res.json();
            if (data.success) {
                setFeedbackMessage('Invitation reminder sent successfully!');
                setTimeout(() => setFeedbackMessage(null), 3500);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setActionLoadingId(null);
        }
    };

    const handleRevokeSeat = async (memberId: string) => {
        if (!confirm('Are you sure you want to revoke this seat? The employee invitation or access will be removed and the seat will be returned to your open quota.')) {
            return;
        }

        setActionLoadingId(memberId);
        try {
            const res = await fetch(`/api/corporate/seats/${memberId}?orgId=${organization?.id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (data.success) {
                setFeedbackMessage('Seat revoked and returned to pool.');
                setTimeout(() => setFeedbackMessage(null), 3500);
                fetchCorporateData();
            }
        } catch (e) {
            console.error(e);
        } finally {
            setActionLoadingId(null);
        }
    };

    const handleExportCSV = () => {
        if (!seats.length) return;

        const headers = ['Name', 'Email', 'Department', 'Status', 'Enrolled Courses', 'Average Progress %', 'Certificate Earned', 'Invited At'];
        const rows = seats.map(s => {
            const coursesStr = (s.enrolledCourses || []).map((c: any) => c.courseTitle).join('; ');
            const avgProg = (s.enrolledCourses && s.enrolledCourses.length) 
                ? Math.round((s.enrolledCourses.reduce((acc: number, cur: any) => acc + (cur.progress || 0), 0)) / s.enrolledCourses.length)
                : 0;
            const certEarned = (s.enrolledCourses || []).some((c: any) => c.certificateEarned) ? 'Yes' : 'No';

            return [
                `"${s.name || ''}"`,
                `"${s.email || ''}"`,
                `"${s.department || ''}"`,
                `"${s.status || ''}"`,
                `"${coursesStr || 'None'}"`,
                `"${avgProg}%"`,
                `"${certEarned}"`,
                `"${s.invitedAt ? new Date(s.invitedAt).toLocaleDateString() : ''}"`
            ].join(',');
        });

        const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `${(organization?.name || 'corporate').toLowerCase().replace(/\s+/g, '_')}_training_report.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Filter seats
    const filteredSeats = seats.filter(s => {
        const matchesFilter = filterTab === 'all' 
            ? true 
            : (filterTab === 'active' ? s.status === 'active' : s.status === 'pending');
        
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = !q || 
            s.name?.toLowerCase().includes(q) || 
            s.email?.toLowerCase().includes(q) || 
            s.department?.toLowerCase().includes(q) ||
            (s.enrolledCourses || []).some((c: any) => c.courseTitle?.toLowerCase().includes(q));

        return matchesFilter && matchesSearch;
    });
    const seatsPaged = usePaged(filteredSeats);

    const totalSeats = organization?.totalSeats || 0;
    const activeSeats = organization?.activeSeats || 0;
    const pendingSeats = organization?.pendingSeats || 0;
    const availableSeats = organization?.availableSeats ?? Math.max(0, totalSeats - seats.length);
    const avgProgress = organization?.avgProgress || 0;

    if (!loading && !organization) {
        return (
            <div className="max-w-2xl mx-auto my-16 p-8 sm:p-10 bg-white dark:bg-night-2 rounded-[26px] text-center space-y-6 shadow-xl animate-fadeIn">
                <div className="w-16 h-16 bg-brand-soft dark:bg-purple-950/40 text-welile-purple dark:text-purple-400 rounded-[22px] flex items-center justify-center mx-auto shadow-inner">
                    <Building2 size={32} />
                </div>
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-stone-900 dark:text-white">Corporate Account Required</h2>
                    <p className="text-sm text-stone-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                        The Corporate Portal is exclusively available to registered corporate organizations and sponsored corporate learners. Upgrade your account or create a corporate plan to unlock team seats and analytics.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                        onClick={() => navigate('/corporate/setup')}
                        className="w-full sm:w-auto px-6 py-3 rounded-[14px] bg-gradient-to-r from-brand to-brand text-white font-semibold text-sm hover:from-brand hover:to-brand transition shadow-lg shadow-purple-500/20 cursor-pointer"
                    >
                        Set Up Corporate Plan
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full sm:w-auto px-6 py-3 rounded-[14px] border border-stone-200 dark:border-slate-700 text-stone-700 dark:text-slate-300 font-semibold text-sm hover:bg-stone-50 dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-fadeIn pb-12">
            {/* Feedback Alert */}
            {feedbackMessage && (
                <div className="p-4 bg-mint-soft dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-[22px] text-emerald-800 dark:text-emerald-300 text-sm font-semibold flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-emerald-500" />
                        <span>{feedbackMessage}</span>
                    </div>
                    <button onClick={() => setFeedbackMessage(null)} className="text-mint dark:text-emerald-400 hover:opacity-75">
                        ✕
                    </button>
                </div>
            )}

            {/* Corporate Branding Hero Header */}
            <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white p-6 sm:p-8 shadow-2xl border border-violet-500/20">
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

                <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    {/* Brand Details */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[22px] bg-white/10 backdrop-blur-md border border-white/20 p-2 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                            {organization?.logoUrl ? (
                                <img
                                    src={organization.logoUrl}
                                    alt={organization.name}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                        (e.target as any).src = '';
                                    }}
                                />
                            ) : (
                                <Building2 className="w-10 h-10 text-violet-300" />
                            )}
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                                    {organization?.name || 'Corporate Learning Portal'}
                                </h1>
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-500/30 text-violet-200 border border-violet-400/30 backdrop-blur-sm flex items-center gap-1">
                                    <Shield size={12} /> ENTERPRISE PLAN
                                </span>
                            </div>

                            <p className="text-xs sm:text-sm text-violet-200/80 mb-3 max-w-xl">
                                Enterprise upskilling program powered by School of AI. Real-time seat allocation, curriculum tracking, and organizational training intelligence.
                            </p>

                            {/* Contact Badges */}
                            <div className="flex flex-wrap items-center gap-4 text-xs text-violet-200">
                                {organization?.contactName && (
                                    <span className="flex items-center gap-1.5 opacity-90">
                                        <Users size={13} className="text-violet-400" />
                                        Lead: <strong>{organization.contactName}</strong>
                                    </span>
                                )}
                                {organization?.contactEmail && (
                                    <span className="flex items-center gap-1.5 opacity-90">
                                        <Mail size={13} className="text-violet-400" />
                                        {organization.contactEmail}
                                    </span>
                                )}
                                {organization?.contactPhone && (
                                    <span className="flex items-center gap-1.5 opacity-90">
                                        <Phone size={13} className="text-violet-400" />
                                        {organization.contactPhone}
                                    </span>
                                )}
                                {organization?.website && (
                                    <a 
                                        href={organization.website} 
                                        target="_blank" 
                                        rel="noreferrer" 
                                        className="flex items-center gap-1.5 hover:underline text-violet-300"
                                    >
                                        <Globe size={13} />
                                        Website
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Action CTAs */}
                    <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                        <button
                            onClick={() => setIsBrandingModalOpen(true)}
                            className="flex-1 lg:flex-none px-4 py-2.5 rounded-[14px] bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
                        >
                            <Edit3 size={14} />
                            <span>Edit Branding</span>
                        </button>

                        <button
                            onClick={() => setIsInviteModalOpen(true)}
                            className="flex-1 lg:flex-none px-5 py-2.5 rounded-[14px] bg-gradient-to-r from-violet-500 to-indigo-500 hover:opacity-95 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-500/25 cursor-pointer"
                        >
                            <UserPlus size={15} />
                            <span>Invite Team Members</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {/* Total Seats */}
                <div className="p-6 rounded-[26px] bg-white dark:bg-night-2 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-stone-500 dark:text-slate-400 uppercase tracking-wider">
                            Total Seats
                        </span>
                        <div className="w-9 h-9 rounded-[14px] bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                            <Building2 size={18} />
                        </div>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-stone-900 dark:text-white">
                            {totalSeats}
                        </div>
                        <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                            {totalSeats >= 50 ? '$15/seat (25% off tier)' : '$20/seat (standard team)'}
                        </p>
                    </div>
                </div>

                {/* Active Learners */}
                <div className="p-6 rounded-[26px] bg-white dark:bg-night-2 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-stone-500 dark:text-slate-400 uppercase tracking-wider">
                            Active Learners
                        </span>
                        <div className="w-9 h-9 rounded-[14px] bg-mint-soft dark:bg-emerald-950/60 text-mint dark:text-emerald-400 flex items-center justify-center">
                            <CheckCircle2 size={18} />
                        </div>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-mint dark:text-emerald-400">
                            {activeSeats}
                        </div>
                        <p className="text-xs text-stone-500 dark:text-slate-400 mt-1">
                            {pendingSeats > 0 ? `${pendingSeats} pending invites waiting` : 'All seats accepted'}
                        </p>
                    </div>
                </div>

                {/* Available Seats */}
                <div className="p-6 rounded-[26px] bg-white dark:bg-night-2 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-stone-500 dark:text-slate-400 uppercase tracking-wider">
                            Available Seats
                        </span>
                        <div className="w-9 h-9 rounded-[14px] bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                            <Users size={18} />
                        </div>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-stone-900 dark:text-white">
                            {availableSeats}
                        </div>
                        <p className="text-xs text-violet-600 dark:text-violet-400 font-semibold mt-1">
                            {availableSeats > 0 ? 'Ready for immediate invite' : 'Seat quota full'}
                        </p>
                    </div>
                </div>

                {/* Team Average Progress */}
                <div className="p-6 rounded-[26px] bg-white dark:bg-night-2 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-stone-500 dark:text-slate-400 uppercase tracking-wider">
                            Avg Team Progress
                        </span>
                        <div className="w-9 h-9 rounded-[14px] bg-brand-soft dark:bg-blue-950/60 text-brand dark:text-blue-400 flex items-center justify-center">
                            <TrendingUp size={18} />
                        </div>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-stone-900 dark:text-white">
                            {avgProgress}%
                        </div>
                        {/* Mini bar */}
                        <div className="w-full bg-stone-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
                            <div 
                                className="bg-gradient-to-r from-violet-500 to-brand h-full rounded-full transition-all duration-500"
                                style={{ width: `${Math.min(100, Math.max(5, avgProgress))}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team Roster & Course Progress Section */}
            <div className="bg-white dark:bg-night-2 rounded-[26px] overflow-hidden">
                {/* Section Controls */}
                <div className="p-6 border-b border-stone-100 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-stone-900 dark:text-white">
                            Corporate Seats & Course Performance
                        </h2>
                        <p className="text-xs text-stone-500 dark:text-slate-400">
                            Monitor team members, their assigned courses, and live learning progress
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleExportCSV}
                            className="px-4 py-2 rounded-[14px] bg-white dark:bg-slate-800 text-stone-700 dark:text-slate-200 text-xs font-bold hover:bg-stone-50 dark:hover:bg-slate-750 transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                            <Download size={14} />
                            <span>Export CSV Report</span>
                        </button>

                        <button
                            onClick={() => setIsInviteModalOpen(true)}
                            className="px-4 py-2 rounded-[14px] bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                        >
                            <UserPlus size={14} />
                            <span>Add Seat</span>
                        </button>
                    </div>
                </div>

                {/* Filters & Search Bar */}
                <div className="p-4 sm:px-6 bg-stone-50/60 dark:bg-slate-850/50 border-b border-stone-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                    {/* Tabs */}
                    <div className="flex items-center gap-1 p-1 bg-stone-200/80 dark:bg-slate-800 rounded-[14px] text-xs font-bold w-full sm:w-auto">
                        <button
                            onClick={() => setFilterTab('all')}
                            className={`px-3 py-1.5 rounded-[12px] transition-all ${filterTab === 'all' ? 'bg-white dark:bg-slate-700 text-violet-600 dark:text-violet-400 shadow-sm' : 'text-stone-600 dark:text-slate-400'}`}
                        >
                            All Seats ({seats.length})
                        </button>
                        <button
                            onClick={() => setFilterTab('active')}
                            className={`px-3 py-1.5 rounded-[12px] transition-all ${filterTab === 'active' ? 'bg-white dark:bg-slate-700 text-violet-600 dark:text-violet-400 shadow-sm' : 'text-stone-600 dark:text-slate-400'}`}
                        >
                            Active Learners ({activeSeats})
                        </button>
                        <button
                            onClick={() => setFilterTab('pending')}
                            className={`px-3 py-1.5 rounded-[12px] transition-all ${filterTab === 'pending' ? 'bg-white dark:bg-slate-700 text-violet-600 dark:text-violet-400 shadow-sm' : 'text-stone-600 dark:text-slate-400'}`}
                        >
                            Invited ({pendingSeats})
                        </button>
                    </div>

                    {/* Search Input */}
                    <div className="relative w-full sm:w-72">
                        <Search size={14} className="absolute left-3.5 top-3 text-stone-400" />
                        <input
                            type="text"
                            placeholder="Search member, email, or course..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-3.5 py-2 text-xs rounded-[14px] bg-white dark:bg-slate-800 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                        />
                    </div>
                </div>

                {/* Team members: a short row each; courses, progress and actions are behind View more */}
                <div ref={seatsPaged.topRef} className="p-3 sm:p-4 space-y-2">
                    {loading ? (
                        <div className="py-10 flex items-center justify-center gap-2 text-stone-400">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-violet-500"></div>
                            <span className="text-sm">Loading corporate seats...</span>
                        </div>
                    ) : filteredSeats.length === 0 ? (
                        <div className="py-10 text-center text-stone-400">
                            <Users className="w-8 h-8 mx-auto mb-2 text-stone-300 dark:text-slate-600" />
                            <p className="font-semibold text-stone-600 dark:text-slate-300">No seats found</p>
                            <p className="text-[11px] text-stone-400 mt-1">Try adjusting your filters or invite new team members.</p>
                        </div>
                    ) : (
                        seatsPaged.rows.map((seat) => {
                            const isActive = seat.status === 'active';
                            const coursesList = seat.enrolledCourses || [];
                            return (
                                <RecordRow
                                    key={seat.id}
                                    title={seat.name || 'Invited User'}
                                    sub={seat.email}
                                    chip={isActive
                                        ? <span className="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">Active</span>
                                        : <span className="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Pending</span>}
                                    value={coursesList.length}
                                    valueLabel={coursesList.length === 1 ? 'Course' : 'Courses'}
                                    more={(
                                        <div className="space-y-3">
                                            <DetailGrid cols={1} items={[
                                                { label: 'Seat', value: seat.isOwner ? 'Corporate Lead (Seat #1)' : (seat.department || 'Team member') },
                                                { label: 'Status', value: isActive ? 'Active Learner' : 'Pending Invite' },
                                            ]} />
                                            {coursesList.length === 0 ? (
                                                <p className="m-0 text-sm text-stone-500">{isActive ? 'No courses enrolled yet' : 'Waiting for employee activation'}</p>
                                            ) : (
                                                <div className="space-y-2">
                                                    {coursesList.map((c: any, i: number) => (
                                                        <div key={i}>
                                                            <div className="flex items-center justify-between text-xs">
                                                                <span className="font-semibold truncate pr-2">{c.courseTitle}</span>
                                                                <span className="font-bold flex items-center gap-1">{c.progress}%{c.certificateEarned && <Award size={12} className="text-amber-500" />}</span>
                                                            </div>
                                                            <div className="w-full bg-stone-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                                                                <div className={`h-full rounded-full ${c.progress === 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-violet-600 to-brand'}`} style={{ width: `${c.progress}%` }} />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                            <div className="flex flex-wrap gap-2">
                                                {seat.isOwner ? (
                                                    <span className="text-xs text-violet-600 font-bold px-3 py-2 bg-violet-50 dark:bg-violet-950/40 rounded-[12px]">Primary Seat</span>
                                                ) : (
                                                    <>
                                                        {!isActive && (
                                                            <button onClick={() => handleResendInvite(seat.id)} disabled={actionLoadingId === seat.id}
                                                                className="inline-flex items-center gap-1.5 min-h-[48px] px-4 rounded-[12px] bg-stone-100 dark:bg-slate-800 text-sm font-bold cursor-pointer">
                                                                <Send size={14} /> Resend invite
                                                            </button>
                                                        )}
                                                        <button onClick={() => handleRevokeSeat(seat.id)} disabled={actionLoadingId === seat.id}
                                                            className="inline-flex items-center gap-1.5 min-h-[48px] px-4 rounded-[12px] bg-red-50 dark:bg-red-950/40 text-red-700 text-sm font-bold cursor-pointer">
                                                            <Trash2 size={14} /> Revoke seat
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                />
                            );
                        })
                    )}
                </div>
                <div className="px-6 pb-4"><Pagination paged={seatsPaged} /></div>
            </div>

            {/* Modals */}
            <CorporateBrandingModal
                isOpen={isBrandingModalOpen}
                onClose={() => setIsBrandingModalOpen(false)}
                organization={organization}
                onSaved={(updated) => {
                    setOrganization(updated);
                    setFeedbackMessage('Corporate branding updated successfully!');
                    setTimeout(() => setFeedbackMessage(null), 3000);
                }}
                userId={user?.id}
            />

            <InviteMembersModal
                isOpen={isInviteModalOpen}
                onClose={() => setIsInviteModalOpen(false)}
                orgId={organization?.id || 'org-welile-corp'}
                availableSeats={availableSeats}
                onInvited={() => {
                    fetchCorporateData();
                    setFeedbackMessage('Invitations dispatched successfully!');
                    setTimeout(() => setFeedbackMessage(null), 3000);
                }}
                user={user}
            />
        </div>
    );
};
export default CorporateDashboard;
