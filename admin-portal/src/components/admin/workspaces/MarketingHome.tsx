import React, { useMemo } from 'react';
import { BarChart3, ClipboardCheck, Handshake, Link2, Mail, Users } from 'lucide-react';
import { kampalaDay } from '../../../lib/peopleMetrics';
import { CHANNELS, channelOf } from '../peopleChannels';
import { HomeProps, LinkCard, NewRequestButton, Section, Tile, TileGrid } from './WorkspaceUi';
import { usePeopleSummary } from './usePeopleSummary';

const MarketingHome: React.FC<HomeProps> = ({ go }) => {
    const { rows, loading } = usePeopleSummary();

    const stats = useMemo(() => {
        const now = Date.now();
        const day = 86400000;
        const last24 = rows.filter(r => now - new Date(r.registered_at).getTime() < day).length;
        const last7 = rows.filter(r => now - new Date(r.registered_at).getTime() < 7 * day).length;
        const today = kampalaDay(now);
        const todayN = rows.filter(r => kampalaDay(r.registered_at) === today).length;
        const channels = CHANNELS.map(c => ({ c, n: rows.filter(r => channelOf(r) === c).length }));
        const byAgent = new Map<string, { all: number; week: number }>();
        rows.forEach(r => {
            const a = (r.agent || '').trim();
            if (!a) return;
            const e = byAgent.get(a) || { all: 0, week: 0 };
            e.all += 1;
            if (now - new Date(r.registered_at).getTime() < 7 * day) e.week += 1;
            byAgent.set(a, e);
        });
        const top = Array.from(byAgent.entries()).sort((x, y) => y[1].all - x[1].all || y[1].week - x[1].week).slice(0, 5);
        return { last24, last7, todayN, channels, top };
    }, [rows]);

    const v = (n: number) => (loading ? '...' : n);
    return (
        <div>
            <Section title="New sign-ups">
                <TileGrid>
                    <Tile label="Last 24 hours" value={v(stats.last24)} />
                    <Tile label="Today" value={v(stats.todayN)} />
                    <Tile label="Last 7 days" value={v(stats.last7)} />
                </TileGrid>
            </Section>
            <Section title="Top agents">
                <div className="rounded-[18px] bg-white dark:bg-night-2 divide-y divide-stone-100 dark:divide-night-3 overflow-hidden">
                    {stats.top.length === 0 && <p className="m-0 p-4 text-sm text-[#6B6680] dark:text-slate-400">{loading ? 'Loading...' : 'No agent sign-ups yet.'}</p>}
                    {stats.top.map(([name, e], i) => (
                        <div key={name} className="flex items-center gap-3 px-4 min-h-[52px]">
                            <span className="w-6 text-[14px] font-extrabold text-brand dark:text-violet-300">{i + 1}</span>
                            <span className="flex-1 min-w-0 truncate text-[15px] font-bold">{name}</span>
                            <span className="text-[13px] text-[#6B6680] dark:text-slate-400">{e.week} this week</span>
                            <span className="text-[15px] font-extrabold w-10 text-right">{e.all}</span>
                        </div>
                    ))}
                </div>
            </Section>
            <Section title="Where people come from">
                <TileGrid>
                    {stats.channels.map(x => <Tile key={x.c} label={x.c} value={v(x.n)} />)}
                </TileGrid>
            </Section>
            <Section title="Agents and marketing tools">
                <div className="flex flex-col gap-2">
                    <LinkCard title="Agent monitoring" sub="How each agent is doing" icon={<Users size={22} />} onClick={() => go('/team')} />
                    <LinkCard title="Staff and links" sub="Agent sign-up links and codes" icon={<Link2 size={22} />} onClick={() => go('/team?tab=staff')} />
                    <LinkCard title="Agent Supervision" sub="Watch agents and their registrations" icon={<Handshake size={22} />} onClick={() => window.location.assign(window.location.origin + '/supervision')} />
                    <LinkCard title="Analytics" sub="Traffic and sign-ups over time" icon={<BarChart3 size={22} />} onClick={() => go('/analytics')} />
                    <LinkCard title="Mails" sub="Emails sent to students" icon={<Mail size={22} />} onClick={() => go('/mails')} />
                    <LinkCard title="My requests" sub="Requests you sent and where they are" icon={<ClipboardCheck size={22} />} onClick={() => go('/workspace?tab=requests&rtab=mine')} />
                </div>
            </Section>
            <div className="mt-5"><NewRequestButton go={go} /></div>
        </div>
    );
};

export default MarketingHome;
