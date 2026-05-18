import React from 'react';
import { LeadStatus } from '../../types';

const colors: Record<LeadStatus, string> = {
    New:        'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300',
    Contacted:  'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/60 dark:text-yellow-300',
    Qualified:  'bg-green-100 text-green-700 dark:bg-green-950/60 dark:text-green-300',
    Lost:       'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300',
};

const LeadStatusBadge = ({ status }: { status: LeadStatus }) => (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status]}`}>
        {status}
    </span>
);

export default LeadStatusBadge;
