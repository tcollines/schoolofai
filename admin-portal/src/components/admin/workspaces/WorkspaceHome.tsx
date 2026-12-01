import React from 'react';
import type { WorkspaceRole } from '../../../lib/workspace';
import CeoHome from './CeoHome';
import CooHome from './CooHome';
import MarketingHome from './MarketingHome';
import FinanceHome from './FinanceHome';

const WorkspaceHome: React.FC<{ role: WorkspaceRole; go: (path: string) => void }> = ({ role, go }) => {
    if (role === 'ceo') return <CeoHome go={go} />;
    if (role === 'coo') return <CooHome go={go} />;
    if (role === 'marketing') return <MarketingHome go={go} />;
    return <FinanceHome go={go} />;
};

export default WorkspaceHome;
