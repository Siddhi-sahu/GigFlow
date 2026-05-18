import React from 'react';
import { LeadFilters } from '../../types';
import { Search } from 'lucide-react';

interface Props {
    filters: LeadFilters;
    onChange: (updated: Partial<LeadFilters>) => void;
}

const LeadFiltersBar = ({ filters, onChange }: Props) => (
    <div className="flex flex-wrap gap-3 mb-6">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
            type="text"
            placeholder="Search by name or email..."
            value={filters.search}
            onChange={e => onChange({ search: e.target.value, page: 1 })}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
        />
        </div>

        {/* Status */}
        <select
        value={filters.status}
        onChange={e => onChange({ status: e.target.value, page: 1 })}
        className="text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
        <option value="">All Statuses</option>
        {['New', 'Contacted', 'Qualified', 'Lost'].map(s => (
            <option key={s} value={s}>{s}</option>
        ))}
        </select>

        {/* Source */}
        <select
        value={filters.source}
        onChange={e => onChange({ source: e.target.value, page: 1 })}
        className="text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
        <option value="">All Sources</option>
        {['Website', 'Instagram', 'Referral'].map(s => (
            <option key={s} value={s}>{s}</option>
        ))}
        </select>

        {/* Sort */}
        <select
        value={filters.sort}
        onChange={e => onChange({ sort: e.target.value as 'latest' | 'oldest', page: 1 })}
        className="text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
        <option value="latest">Latest First</option>
        <option value="oldest">Oldest First</option>
        </select>
    </div>
);

export default LeadFiltersBar;
