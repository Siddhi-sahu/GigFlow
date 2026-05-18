import React, { useState, useEffect } from 'react';
import { Lead, LeadInput, LeadStatus, LeadSource } from '../../types';
import { X } from 'lucide-react';
import { getErrorMessage } from '../../utils/apiError';

interface Props {
    lead?: Lead | null;
    onClose: () => void;
    onSave: (data: LeadInput) => Promise<void>;
}

const defaultForm: LeadInput = {
    name: '',
    email: '',
    status: 'New' as LeadStatus,
    source: 'Website' as LeadSource,
};

const LeadModal = ({ lead, onClose, onSave }: Props) => {
    const [form, setForm]     = useState(defaultForm);
    const [loading, setLoading] = useState(false);
    const [error, setError]   = useState('');

    useEffect(() => {
        if (lead) {
        setForm({ name: lead.name, email: lead.email, status: lead.status, source: lead.source });
        } else {
        setForm(defaultForm);
        }
    }, [lead]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!form.name.trim() || !form.email.trim()) { setError('Name and email are required'); return; }
        setLoading(true);
        try {
        await onSave(form);
        onClose();
        } catch (err: unknown) {
        setError(getErrorMessage(err, 'Something went wrong'));
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-700">
            <div className="flex items-center justify-between p-6 border-b dark:border-slate-800">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                {lead ? 'Edit Lead' : 'Add New Lead'}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:text-slate-400 dark:hover:text-white" aria-label="Close modal">
                <X size={20} />
            </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md text-sm dark:bg-red-950/40 dark:text-red-300">{error}</div>}

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Name</label>
                <input
                type="text" required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                placeholder="John Doe"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Email</label>
                <input
                type="email" required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                placeholder="john@example.com"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Status</label>
                <select
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value as LeadStatus })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                    {['New', 'Contacted', 'Qualified', 'Lost'].map(s => (
                    <option key={s} value={s}>{s}</option>
                    ))}
                </select>
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Source</label>
                <select
                    value={form.source}
                    onChange={e => setForm({ ...form, source: e.target.value as LeadSource })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                    {['Website', 'Instagram', 'Referral'].map(s => (
                    <option key={s} value={s}>{s}</option>
                    ))}
                </select>
                </div>
            </div>

            <div className="flex gap-3 pt-2">
                <button
                type="button" onClick={onClose}
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                Cancel
                </button>
                <button
                type="submit" disabled={loading}
                className="flex-1 bg-blue-600 text-white py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition"
                >
                {loading ? 'Saving...' : lead ? 'Update Lead' : 'Create Lead'}
                </button>
            </div>
            </form>
        </div>
        </div>
    );
};

export default LeadModal;
