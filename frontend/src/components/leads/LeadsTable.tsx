import React from 'react';
import { Lead } from '../../types';
import LeadStatusBadge from './LeadStatusBadge';
import { Pencil, Trash2 } from 'lucide-react';

interface Props {
    leads: Lead[];
    isAdmin: boolean;
    onEdit: (lead: Lead) => void;
    onDelete: (id: string) => void;
}

const LeadsTable = ({ leads, isAdmin, onEdit, onDelete }: Props) => {
    if (leads.length === 0) {
        return (
        <div className="text-center py-16 text-gray-400 dark:text-slate-400">
            <p className="text-lg font-medium dark:text-slate-300">No leads found</p>
            <p className="text-sm mt-1">Try adjusting your filters or add a new lead</p>
        </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-slate-800">
        <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wide dark:bg-slate-900 dark:text-slate-400">
            <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Source</th>
                <th className="px-4 py-3 text-left">Created</th>
                <th className="px-4 py-3 text-left">Actions</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {leads.map(lead => (
                <tr key={lead._id} className="hover:bg-gray-50 transition dark:hover:bg-slate-800/70">
                <td className="px-4 py-3 font-medium text-gray-800 dark:text-white">{lead.name}</td>
                <td className="px-4 py-3 text-gray-500 dark:text-slate-300">{lead.email}</td>
                <td className="px-4 py-3"><LeadStatusBadge status={lead.status} /></td>
                <td className="px-4 py-3 text-gray-500 dark:text-slate-300">{lead.source}</td>
                <td className="px-4 py-3 text-gray-400 dark:text-slate-500">
                    {new Date(lead.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                    <div className="flex gap-2">
                    <button
                        onClick={() => onEdit(lead)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition dark:text-slate-500 dark:hover:bg-blue-950/50 dark:hover:text-blue-300"
                        aria-label={`Edit ${lead.name}`}
                    >
                        <Pencil size={15} />
                    </button>
                    {isAdmin && (
                        <button
                        onClick={() => onDelete(lead._id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition dark:text-slate-500 dark:hover:bg-red-950/50 dark:hover:text-red-300"
                        aria-label={`Delete ${lead.name}`}
                        >
                        <Trash2 size={15} />
                        </button>
                    )}
                    </div>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    );
};

export default LeadsTable;
