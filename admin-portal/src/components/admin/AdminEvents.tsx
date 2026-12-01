import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Trash2, MapPin, Video, Users, Clock, Send, X, Edit, Copy, GraduationCap, BookOpen, FileText } from 'lucide-react';
import { useAdmin } from '../../hooks/useAdmin';
import { supabaseClient } from '../../lib/supabaseClient';
import Pagination, { usePaged } from './Pagination';

interface EventItem {
    id: string;
    title: string;
    description: string;
    date: string;
    time: string;
    type: 'Workshop' | 'Webinar' | 'Panel' | 'Meeting' | 'Announcement' | 'Lesson';
    speaker: string;
    medium?: 'Online' | 'Physical';
    meetLink?: string;
    location?: string;
    courseId: string;
    sectionId?: string;
    moduleId?: string;
    attendeeCount: number;
    tags?: string[];
    premiered?: boolean;
}

const defaultAdminEvents = [
    {
        id: 'ev-1',
        title: 'Generative AI Hackathon: Building with LLMs',
        description: 'Join WSAI instructors and mentors for an intensive hackathon where you will build and deploy functional GenAI projects using OpenAI API, LangChain, and Streamlit.',
        date: '2026-07-15',
        time: '14:00 - 17:00 (SAST)',
        type: 'Workshop',
        speaker: 'Dr. Sarah Jenkins, Head of Generative AI Research',
        tags: ['LLMs', 'LangChain', 'GenAI'],
        courseId: 'global',
        attendeeCount: 142,
        medium: 'Online',
        meetLink: 'https://meet.google.com/zgd-bexr-jfy',
        premiered: true
    },
    {
        id: 'ev-3',
        title: 'AI Ethics & Compliance Forum: Navigating Future Policies',
        description: 'A curated expert panel discussion exploring global policies, bias mitigation strategies, and commercial transparency guidelines for enterprise machine learning products.',
        date: '2026-08-05',
        time: '16:00 - 18:00 (SAST)',
        type: 'Panel',
        speaker: 'Panel of Legal Counsel and AI Ethicists',
        tags: ['Ethics', 'Compliance', 'Policy'],
        courseId: 'global',
        attendeeCount: 206,
        medium: 'Physical',
        location: 'Main Auditorium, Campus A, Cape Town'
    }
];

const AdminEvents: React.FC = () => {
    const isEventExpired = (event: EventItem) => {
        try {
            const cleanTime = event.time.trim();
            const timePart = cleanTime.split('-')[0].trim().split(' ')[0];
            let [hours, minutes] = timePart.split(':').map(Number);
            if (isNaN(hours) || isNaN(minutes)) return false;
            
            const isPM = cleanTime.toLowerCase().includes('pm');
            const isAM = cleanTime.toLowerCase().includes('am');
            if (isPM && hours < 12) {
                hours += 12;
            } else if (isAM && hours === 12) {
                hours = 0;
            }
            
            const [year, month, day] = event.date.split('-').map(Number);
            if (isNaN(year) || isNaN(month) || isNaN(day)) return false;
            
            const eventDate = new Date(year, month - 1, day, hours, minutes, 0, 0);
            return eventDate.getTime() < Date.now();
        } catch (e) {
            return false;
        }
    };

    const { users, courses } = useAdmin(true);
    const [events, setEvents] = useState<EventItem[]>([]);
    const eventsPaged = usePaged(events);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

    // Form states
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [timeHour, setTimeHour] = useState('12');
    const [timeMinute, setTimeMinute] = useState('00');
    const [timePeriod, setTimePeriod] = useState('PM');
    const [type, setType] = useState<'Workshop' | 'Webinar' | 'Panel' | 'Lesson'>('Workshop');
    const [speaker, setSpeaker] = useState('Admin Team');
    const [courseId, setCourseId] = useState('global');
    const [sectionId, setSectionId] = useState('');
    const [moduleId, setModuleId] = useState('');
    const [medium, setMedium] = useState<'Online' | 'Physical'>('Online');
    const [meetLink, setMeetLink] = useState('');
    const [location, setLocation] = useState('');
    const [premiered, setPremiered] = useState(false);
    const [visibility, setVisibility] = useState<'basic' | 'pro' | 'instructor'>('basic');

    const selectedCourseData = courses.find(c => c.id === courseId);
    const sectionsList = selectedCourseData?.sections || [];
    const selectedSectionData = sectionsList.find(s => s.id === sectionId);
    const modulesList = selectedSectionData?.lessons || [];

    // Sync timeHour, timeMinute, and timePeriod back to time string
    useEffect(() => {
        setTime(`${timeHour}:${timeMinute} ${timePeriod}`);
    }, [timeHour, timeMinute, timePeriod]);

    // Reactive: default speaker, section, and module based on course selection
    useEffect(() => {
        if (type === 'Lesson') {
            // Force select a specific course if it was global
            if (courseId === 'global' && courses.length > 0) {
                setCourseId(courses[0].id);
                return;
            }

            const course = courses.find(c => c.id === courseId);
            if (course) {
                if (course.instructor) {
                    setSpeaker(course.instructor);
                }
                const firstSection = course.sections?.[0];
                if (firstSection) {
                    setSectionId(firstSection.id);
                    const firstModule = firstSection.lessons?.[0];
                    if (firstModule) {
                        setModuleId(firstModule.id);
                    } else {
                        setModuleId('');
                    }
                } else {
                    setSectionId('');
                    setModuleId('');
                }
            }
        }
    }, [courseId, type, courses]);

    // Reactive: default module when sectionId changes
    useEffect(() => {
        if (type === 'Lesson' && courseId !== 'global') {
            const course = courses.find(c => c.id === courseId);
            const section = course?.sections?.find(s => s.id === sectionId);
            const firstModule = section?.lessons?.[0];
            if (firstModule) {
                setModuleId(firstModule.id);
            } else {
                setModuleId('');
            }
        }
    }, [sectionId, type, courseId, courses]);

    // Reactive: autofill event title and description based on selected module
    useEffect(() => {
        if (type === 'Lesson' && moduleId) {
            const course = courses.find(c => c.id === courseId);
            const section = course?.sections?.find(s => s.id === sectionId);
            const module = section?.lessons?.find(m => m.id === moduleId);
            if (module) {
                setTitle(`Lesson: ${module.title}`);
                setDescription(`A scheduled live learning session covering "${module.title}" in the unit "${section?.title || 'Course Unit'}" of ${course?.title || 'Course'}.`);
            }
        }
    }, [moduleId, type, courseId, sectionId, courses]);

    const openCreateModal = () => {
        setEditingEvent(null);
        setTitle('');
        setDescription('');
        setDate('');
        setTimeHour('12');
        setTimeMinute('00');
        setTimePeriod('PM');
        setTime('12:00 PM');
        setType('Workshop');
        setSpeaker('Admin Team');
        setCourseId('global');
        setSectionId('');
        setModuleId('');
        setMedium('Online');
        setMeetLink('');
        setLocation('');
        setPremiered(false);
        setVisibility('basic');
        setIsModalOpen(true);
    };

    const openEditModal = (event: EventItem) => {
        setEditingEvent(event);
        setTitle(event.title);
        setDescription(event.description);
        setDate(event.date);
        
        let initialHour = '12';
        let initialMinute = '00';
        let initialPeriod = 'PM';
        try {
            const cleanTime = event.time.trim();
            const firstPart = cleanTime.split(' ')[0]; // "14:00" or "02:00"
            let [h, m] = firstPart.split(':').map(Number);
            if (!isNaN(h) && !isNaN(m)) {
                const isPM = cleanTime.toLowerCase().includes('pm') || h >= 12;
                initialPeriod = isPM ? 'PM' : 'AM';
                if (h > 12) {
                    h -= 12;
                } else if (h === 0) {
                    h = 12;
                }
                initialHour = String(h).padStart(2, '0');
                initialMinute = String(m).padStart(2, '0');
            }
        } catch (e) {
            console.error("Failed to parse time:", e);
        }
        
        setTimeHour(initialHour);
        setTimeMinute(initialMinute);
        setTimePeriod(initialPeriod);
        setTime(event.time);
        
        setType(event.type as any);
        setSpeaker(event.speaker);
        setCourseId(event.courseId);
        setSectionId(event.sectionId || '');
        setModuleId(event.moduleId || '');
        setMedium(event.medium || 'Online');
        setMeetLink(event.meetLink || '');
        setLocation(event.location || '');
        setPremiered(!!event.premiered);
        setVisibility(event.visibility || 'basic');
        setIsModalOpen(true);
    };

    const openReuseModal = (event: EventItem) => {
        setEditingEvent(null);
        setTitle(event.title);
        setDescription(event.description);
        setDate(event.date);
        
        let initialHour = '12';
        let initialMinute = '00';
        let initialPeriod = 'PM';
        try {
            const cleanTime = event.time.trim();
            const firstPart = cleanTime.split(' ')[0]; // "14:00" or "02:00"
            let [h, m] = firstPart.split(':').map(Number);
            if (!isNaN(h) && !isNaN(m)) {
                const isPM = cleanTime.toLowerCase().includes('pm') || h >= 12;
                initialPeriod = isPM ? 'PM' : 'AM';
                if (h > 12) {
                    h -= 12;
                } else if (h === 0) {
                    h = 12;
                }
                initialHour = String(h).padStart(2, '0');
                initialMinute = String(m).padStart(2, '0');
            }
        } catch (e) {
            console.error("Failed to parse time:", e);
        }
        
        setTimeHour(initialHour);
        setTimeMinute(initialMinute);
        setTimePeriod(initialPeriod);
        setTime(event.time);
        
        setType(event.type as any);
        setSpeaker(event.speaker);
        setCourseId(event.courseId);
        setSectionId(event.sectionId || '');
        setModuleId(event.moduleId || '');
        setMedium(event.medium || 'Online');
        setMeetLink(event.meetLink || '');
        setLocation(event.location || '');
        setPremiered(!!event.premiered);
        setVisibility(event.visibility || 'basic');
        setIsModalOpen(true);
    };

    const loadEvents = async () => {
        const { data } = await supabaseClient.from('events').select('*');
        if (data) {
            setEvents(data);
        }
    };

    useEffect(() => {
        loadEvents();
        window.addEventListener('admin-events-update', loadEvents);
        return () => {
            window.removeEventListener('admin-events-update', loadEvents);
        };
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this event?')) return;
        await supabaseClient.from('events').delete().eq('id', id);
        window.dispatchEvent(new Event('admin-events-update'));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description || !date || !time) {
            alert('Please fill out all fields.');
            return;
        }

        // Validate that event is scheduled at least 30 minutes in the future
        try {
            const cleanTime = time.trim();
            const timePart = cleanTime.split(' ')[0]; // "14:00" or "02:30"
            let [hours, minutes] = timePart.split(':').map(Number);
            const [year, month, day] = date.split('-').map(Number);
            
            if (isNaN(hours) || isNaN(minutes) || isNaN(year) || isNaN(month) || isNaN(day)) {
                alert('Please enter a valid date (YYYY-MM-DD) and a start time.');
                return;
            }
            
            const isPM = cleanTime.toLowerCase().includes('pm');
            const isAM = cleanTime.toLowerCase().includes('am');
            if (isPM && hours < 12) {
                hours += 12;
            } else if (isAM && hours === 12) {
                hours = 0;
            }
        } catch (err) {
            alert('Please check the date and time format.');
            return;
        }

        if (medium === 'Online') {
            if (!meetLink) {
                alert('Please provide a Google Meet link for the online session.');
                return;
            }
            if (!meetLink.includes('meet.google.com') && !meetLink.startsWith('http')) {
                alert('Please enter a valid Google Meet link.');
                return;
            }
        } else {
            if (!location) {
                alert('Please provide a physical location.');
                return;
            }
        }

        if (editingEvent) {
            await supabaseClient.from('events').update({
                title,
                description,
                date,
                time,
                type,
                speaker,
                courseId,
                sectionId: type === 'Lesson' ? sectionId : undefined,
                moduleId: type === 'Lesson' ? moduleId : undefined,
                medium,
                meetLink: medium === 'Online' ? meetLink : undefined,
                location: medium === 'Physical' ? location : undefined,
                tags: courseId === 'global' ? ['Global'] : [courses.find(c => c.id === courseId)?.title || 'Course'],
                premiered,
                visibility
            }).eq('id', editingEvent.id);
        } else {
            const newEvent = {
                title,
                description,
                date,
                time,
                type,
                speaker,
                courseId,
                sectionId: type === 'Lesson' ? sectionId : undefined,
                moduleId: type === 'Lesson' ? moduleId : undefined,
                attendeeCount: 0,
                medium,
                meetLink: medium === 'Online' ? meetLink : undefined,
                location: medium === 'Physical' ? location : undefined,
                tags: courseId === 'global' ? ['Global'] : [courses.find(c => c.id === courseId)?.title || 'Course'],
                premiered,
                visibility
            };
            await supabaseClient.from('events').insert(newEvent);
        }

        window.dispatchEvent(new Event('admin-events-update'));

        // Trigger notification for all users
        users.forEach(u => {
            if (u.email) {
                const key = `portal-notifications-${u.email}`;
                const storedNotifs = localStorage.getItem(key);
                const notifList = storedNotifs ? JSON.parse(storedNotifs) : [];
                const newNotif = {
                    id: 'admin-broadcast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
                    title: editingEvent ? `Event Updated: ${title}` : `New Event: ${title}`,
                    description: description,
                    timestamp: new Date().toISOString(),
                    read: false,
                    type: 'system'
                };
                localStorage.setItem(key, JSON.stringify([newNotif, ...notifList]));
            }
        });
        window.dispatchEvent(new Event('notifications-update'));

        // Reset
        setIsModalOpen(false);
        setEditingEvent(null);
        setTitle('');
        setDescription('');
        setDate('');
        setTime('');
        setSpeaker('Admin Team');
        setCourseId('global');
        setSectionId('');
        setModuleId('');
        setMeetLink('');
        setMedium('Online');
        setLocation('');
        setPremiered(false);
        setVisibility('basic');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white dark:bg-night-2 p-6 rounded-[22px] transition-colors">
                <div>
                    <h1 className="m-0 text-[28px] font-extrabold tracking-[-0.02em]">Ongoing and upcoming events</h1>
                    <p className="text-sm text-stone-500 dark:text-slate-400 mt-1">Manage and publish live events or workshops for students</p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="flex items-center gap-2 bg-brand hover:bg-brand-mid text-white px-4 py-2.5 rounded-[14px] font-medium text-sm transition-colors cursor-pointer shadow-md shadow-violet-200 dark:shadow-none"
                >
                    <Plus size={16} /> Add Event
                </button>
            </div>

            <div ref={eventsPaged.topRef}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.length === 0 ? (
                    <div className="col-span-full bg-white dark:bg-night-2 p-12 text-center text-stone-500 dark:text-slate-400 rounded-[22px]">
                        No upcoming events scheduled. Click "Add Event" to schedule one.
                    </div>
                ) : (
                    eventsPaged.rows.map(event => (
                        <div key={event.id} className="bg-white dark:bg-night-2 p-6 rounded-[22px] flex flex-col justify-between transition-colors relative group">
                            <div className="absolute top-4 right-4 flex gap-1 z-10">
                                <button
                                    onClick={() => openReuseModal(event)}
                                    className="text-stone-400 hover:text-mint p-1.5 hover:bg-mint-soft dark:hover:bg-green-950/20 rounded-[12px] transition-colors cursor-pointer border-0 bg-transparent"
                                    title="Reuse Event (Duplicate)"
                                >
                                    <Copy size={16} />
                                </button>
                                <button
                                    onClick={() => openEditModal(event)}
                                    className="text-stone-400 hover:text-violet-600 p-1.5 hover:bg-violet-50 dark:hover:bg-violet-950/20 rounded-[12px] transition-colors cursor-pointer border-0 bg-transparent"
                                    title="Edit Event"
                                >
                                    <Edit size={16} />
                                </button>
                                <button
                                    onClick={() => handleDelete(event.id)}
                                    className="text-stone-400 hover:text-red-500 p-1.5 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-[12px] transition-colors cursor-pointer border-0 bg-transparent"
                                    title="Delete Event"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="px-2.5 py-1 bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400 rounded-full text-xs font-bold uppercase tracking-wider">
                                        {event.type}
                                    </span>
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                        event.medium === 'Online' 
                                            ? 'bg-mint-soft dark:bg-green-950/30 text-mint dark:text-green-400' 
                                            : 'bg-brand-soft dark:bg-blue-950/30 text-brand dark:text-blue-400'
                                    }`}>
                                        {event.medium || 'Online'}
                                    </span>
                                    {isEventExpired(event) && (
                                        <span className="px-2.5 py-1 bg-red-55/90 dark:bg-red-950/30 text-red-600 dark:text-red-400 rounded-full text-xs font-bold uppercase tracking-wider">
                                            Expired
                                        </span>
                                    )}
                                </div>

                                <h3 className="font-bold text-stone-900 dark:text-white text-lg group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors mb-2 text-left">
                                    {event.title}
                                </h3>

                                <p className="text-stone-500 dark:text-slate-400 text-sm line-clamp-3 mb-4 text-left">
                                    {event.description}
                                </p>

                                <div className="space-y-2.5 text-xs text-stone-600 dark:text-slate-350 border-t border-stone-50 dark:border-slate-800/50 pt-4">
                                    <div className="flex items-center gap-2">
                                        <Clock size={14} className="text-violet-500 shrink-0" />
                                        <span>{event.date} @ {event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Users size={14} className="text-violet-500 shrink-0" />
                                        <span>Speaker: <strong className="text-stone-800 dark:text-stone-200">{event.speaker}</strong></span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {event.medium === 'Online' ? (
                                            <>
                                                <Video size={14} className="text-green-500 shrink-0" />
                                                <a href={event.meetLink} target="_blank" rel="noopener noreferrer" className="text-mint dark:text-green-400 hover:underline line-clamp-1">
                                                    {event.meetLink}
                                                </a>
                                            </>
                                        ) : (
                                            <>
                                                <MapPin size={14} className="text-blue-500 shrink-0" />
                                                <span className="line-clamp-1 text-stone-800 dark:text-stone-200">{event.location}</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                             <div className="mt-4 pt-4 border-t border-stone-50 dark:border-slate-800/50 flex flex-col gap-2 text-xs">
                                 <div className="flex justify-between items-center text-stone-400 dark:text-slate-500">
                                     <span>
                                         Target Course: <strong className="text-stone-600 dark:text-slate-300 capitalize">{event.courseId === 'global' ? 'Global' : courses.find(c => c.id === event.courseId)?.title || 'Course specific'}</strong>
                                     </span>
                                     <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                         event.visibility === 'instructor' 
                                             ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50' 
                                             : event.visibility === 'pro'
                                                 ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/50'
                                                 : 'bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400 border border-violet-100 dark:border-violet-900/50'
                                     }`}>
                                         {event.visibility === 'instructor' ? 'Instructor Only' : event.visibility === 'pro' ? 'Pro Only' : 'Basic (All)'}
                                     </span>
                                 </div>
                                {event.type === 'Lesson' && (
                                    <div className="text-[10px] bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-[14px] border border-stone-100 dark:border-slate-800 space-y-1 text-left">
                                        <p><GraduationCap className="inline-block w-4 h-4 mr-1 align-middle" /> <strong className="text-stone-700 dark:text-slate-200">Course:</strong> {courses.find(c => c.id === event.courseId)?.title || 'Unknown Course'}</p>
                                        <p><BookOpen className="inline-block w-4 h-4 mr-1 align-middle" /> <strong className="text-stone-700 dark:text-slate-200">Unit:</strong> {courses.find(c => c.id === event.courseId)?.sections?.find(s => s.id === event.sectionId)?.title || 'Unknown Unit'}</p>
                                        <p><FileText className="inline-block w-4 h-4 mr-1 align-middle" /> <strong className="text-stone-700 dark:text-slate-200">Module:</strong> {courses.find(c => c.id === event.courseId)?.sections?.find(s => s.id === event.sectionId)?.lessons?.find(l => l.id === event.moduleId)?.title || 'Unknown Module'}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
            <Pagination paged={eventsPaged} />
            </div>

            {/* Create / Edit Event Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-night-2 rounded-[26px] w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-stone-100 dark:border-slate-800 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-stone-900 dark:text-white flex items-center gap-2">
                                <Calendar size={20} className="text-violet-600" /> {editingEvent ? 'Edit Scheduled Event' : 'Create New Event'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-stone-600 dark:hover:text-slate-200 cursor-pointer border-0 bg-transparent">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-left">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Event Type</label>
                                    <select 
                                        value={type} 
                                        onChange={(e) => setType(e.target.value as any)}
                                        className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm"
                                    >
                                        <option value="Workshop">Workshop</option>
                                        <option value="Webinar">Webinar</option>
                                        <option value="Panel">Panel Discussion</option>
                                        <option value="Lesson">Lesson</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Host / Speaker</label>
                                    <input 
                                        type="text" 
                                        value={speaker} 
                                        onChange={(e) => setSpeaker(e.target.value)}
                                        className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm"
                                        placeholder="e.g. Dr. Sarah Jenkins" 
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Event Title</label>
                                <input 
                                    type="text" 
                                    value={title} 
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm"
                                    placeholder="Enter event title..." 
                                    required
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Description</label>
                                <textarea 
                                    value={description} 
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm h-24"
                                    placeholder="Enter event details and what students will learn..." 
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Date</label>
                                    <input 
                                        type="date" 
                                        value={date} 
                                        onChange={(e) => setDate(e.target.value)}
                                        className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm" 
                                        required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Time</label>
                                    <div className="flex items-center gap-1 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] p-2.5 w-full text-sm">
                                        <select
                                            value={timeHour}
                                            onChange={(e) => setTimeHour(e.target.value)}
                                            className="bg-transparent text-stone-800 dark:text-slate-200 outline-none cursor-pointer flex-1 text-center"
                                        >
                                            {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map(h => (
                                                <option key={h} value={h} className="bg-white dark:bg-night-2 text-stone-800 dark:text-slate-200">{h}</option>
                                            ))}
                                        </select>
                                        <span className="text-stone-400 dark:text-slate-500 font-bold">:</span>
                                        <select
                                            value={timeMinute}
                                            onChange={(e) => setTimeMinute(e.target.value)}
                                            className="bg-transparent text-stone-800 dark:text-slate-200 outline-none cursor-pointer flex-1 text-center"
                                        >
                                            {Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0')).map(m => (
                                                <option key={m} value={m} className="bg-white dark:bg-night-2 text-stone-800 dark:text-slate-200">{m}</option>
                                            ))}
                                        </select>
                                        <select
                                            value={timePeriod}
                                            onChange={(e) => setTimePeriod(e.target.value)}
                                            className="bg-transparent text-stone-800 dark:text-slate-200 font-semibold outline-none cursor-pointer flex-1 text-center"
                                        >
                                            <option value="AM" className="bg-white dark:bg-night-2 text-stone-800 dark:text-slate-200">AM</option>
                                            <option value="PM" className="bg-white dark:bg-night-2 text-stone-800 dark:text-slate-200">PM</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {type === 'Lesson' ? (
                                <div className="space-y-3 p-3 bg-stone-50/50 dark:bg-slate-800/40 rounded-[22px] border border-stone-150/40 dark:border-slate-850">
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand dark:text-purple-400">Lesson Linkage Details</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Course Preference</label>
                                            <select 
                                                value={courseId === 'global' ? '' : courseId} 
                                                onChange={(e) => setCourseId(e.target.value)}
                                                className="w-full p-2 bg-white dark:bg-night-2 rounded-[14px] text-xs"
                                                required
                                            >
                                                <option value="" disabled>Select Course...</option>
                                                {courses.map(c => (
                                                    <option key={c.id} value={c.id}>{c.title}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Course Unit (Section)</label>
                                            <select 
                                                value={sectionId} 
                                                onChange={(e) => setSectionId(e.target.value)}
                                                className="w-full p-2 bg-white dark:bg-night-2 rounded-[14px] text-xs"
                                                required
                                                disabled={!courseId || courseId === 'global'}
                                            >
                                                <option value="" disabled>Select Unit...</option>
                                                {sectionsList.map(s => (
                                                    <option key={s.id} value={s.id}>{s.title}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Module (Lesson)</label>
                                            <select 
                                                value={moduleId} 
                                                onChange={(e) => setModuleId(e.target.value)}
                                                className="w-full p-2 bg-white dark:bg-night-2 rounded-[14px] text-xs"
                                                required
                                                disabled={!sectionId}
                                            >
                                                <option value="" disabled>Select Module...</option>
                                                {modulesList.map(m => (
                                                    <option key={m.id} value={m.id}>{m.title}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Target Course</label>
                                    <select 
                                        value={courseId} 
                                        onChange={(e) => setCourseId(e.target.value)}
                                        className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm"
                                    >
                                        <option value="global">Global (All Students)</option>
                                        {courses.map(c => (
                                            <option key={c.id} value={c.id}>{c.title}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Target Plan (Visibility)</label>
                                <select 
                                    value={visibility} 
                                    onChange={(e) => setVisibility(e.target.value as any)}
                                    className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm"
                                >
                                    <option value="basic">Basic (All Students)</option>
                                    <option value="pro">Pro (Pro & Sponsored Students Only)</option>
                                    <option value="instructor">Instructor Only</option>
                                </select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Event Medium</label>
                                <select 
                                    value={medium} 
                                    onChange={(e) => setMedium(e.target.value as any)}
                                    className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm"
                                >
                                    <option value="Online">Online / Virtual Meeting</option>
                                    <option value="Physical">Physical / In-Person Campus</option>
                                </select>
                            </div>

                            {medium === 'Online' ? (
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Google Meet Link</label>
                                    <input 
                                        type="text" 
                                        value={meetLink} 
                                        onChange={(e) => setMeetLink(e.target.value)}
                                        className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm"
                                        placeholder="https://meet.google.com/abc-defg-hij" 
                                    />
                                </div>
                            ) : (
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-stone-600 dark:text-slate-400">Physical Location / Room</label>
                                    <input 
                                        type="text" 
                                        value={location} 
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="w-full p-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-[14px] text-sm"
                                        placeholder="e.g. Main Auditorium, Cape Town" 
                                    />
                                </div>
                            )}

                            <div className="flex items-center gap-2 pt-2 text-left">
                                <input 
                                    type="checkbox" 
                                    id="premiered" 
                                    checked={premiered} 
                                    onChange={(e) => setPremiered(e.target.checked)}
                                    className="w-4 h-4 text-violet-600 border-stone-300 rounded focus:ring-brand cursor-pointer"
                                />
                                <label htmlFor="premiered" className="text-xs font-semibold text-stone-700 dark:text-slate-300 cursor-pointer select-none">
                                    Premiere Event (Always show ticking countdown on student portal)
                                </label>
                            </div>

                            <div className="pt-4 border-t border-stone-100 dark:border-slate-800 flex justify-end gap-3">
                                <button 
                                    type="button" 
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 border border-stone-200 dark:border-slate-700 text-stone-700 dark:text-slate-300 bg-transparent rounded-[14px] text-sm font-medium hover:bg-stone-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    className="px-5 py-2 bg-brand hover:bg-violet-750 text-white rounded-[14px] text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer shadow-md shadow-violet-200 dark:shadow-none"
                                >
                                    <Send size={14} /> {editingEvent ? 'Save Changes' : 'Schedule Event'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminEvents;
