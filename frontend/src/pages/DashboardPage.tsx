import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useDebounce } from '../hooks/useDebounce';
import { getLeadsApi, createLeadApi, updateLeadApi, deleteLeadApi, exportLeadsCSV } from '../api/leads';
import { Lead, LeadFilters, LeadInput, PaginationMeta } from '../types';
import LeadsTable    from '../components/leads/LeadsTable';
import LeadFiltersBar from '../components/leads/LeadFilters';
import LeadModal     from '../components/leads/LeadModal';
import Pagination    from '../components/ui/Pagination';
import ThemeToggle from '../components/ui/ThemeToggle';
import { getErrorMessage } from '../utils/apiError';
import { Plus, Download, LogOut } from 'lucide-react';

const defaultFilters: LeadFilters = {
    status: '', source: '', search: '', sort: 'latest', page: 1,
};

const defaultPagination: PaginationMeta = {
    total: 0, page: 1, limit: 10, totalPages: 0,
};

const DashboardPage = () => {
    const { user, logout, isAdmin } = useAuth();

    const [leads, setLeads]           = useState<Lead[]>([]);
    const [loading, setLoading]       = useState(false);
    const [filters, setFilters]       = useState<LeadFilters>(defaultFilters);
    const [pagination, setPagination] = useState<PaginationMeta>(defaultPagination);
    const [modalOpen, setModalOpen]   = useState(false);
    const [editingLead, setEditingLead] = useState<Lead | null>(null);
    const [error, setError] = useState('');
    const [exporting, setExporting] = useState(false);

    const debouncedSearch = useDebounce(filters.search, 400);

    const fetchLeads = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
        const res = await getLeadsApi({ ...filters, search: debouncedSearch });
        setLeads(res.data);
        setPagination(res.pagination);
        } catch (err: unknown) {
        setError(getErrorMessage(err, 'Failed to fetch leads'));
        } finally {
        setLoading(false);
        }
    }, [filters, debouncedSearch]);

    useEffect(() => { fetchLeads(); }, [fetchLeads]);

    const handleFilterChange = (updated: Partial<LeadFilters>) => {
        setFilters(prev => ({ ...prev, ...updated }));
    };

    const handleSave = async (data: LeadInput) => {
        if (editingLead) {
        await updateLeadApi(editingLead._id, data);
        } else {
        await createLeadApi(data);
        }
        fetchLeads();
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Delete this lead?')) return;
        setError('');
        try {
        await deleteLeadApi(id);
        fetchLeads();
        } catch (err: unknown) {
        setError(getErrorMessage(err, 'Failed to delete lead'));
        }
    };

    const handleEdit = (lead: Lead) => {
        setEditingLead(lead);
        setModalOpen(true);
    };

    const handleAddNew = () => {
        setEditingLead(null);
        setModalOpen(true);
    };

    const handleExport = async () => {
        setExporting(true);
        setError('');
        try {
        await exportLeadsCSV({ ...filters, search: debouncedSearch });
        } catch (err: unknown) {
        setError(getErrorMessage(err, 'Failed to export leads'));
        } finally {
        setExporting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 transition-colors dark:bg-slate-950">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">GigFlow</h1>
                <p className="text-xs text-gray-400 mt-0.5 dark:text-slate-400">
                {user?.name} · <span className="capitalize">{user?.role}</span>
                </p>
            </div>
            <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
                onClick={logout}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition dark:text-slate-300 dark:hover:text-white"
            >
                <LogOut size={16} /> Sign out
            </button>
            </div>
            </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
            {/* Top bar */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Leads</h2>
                <p className="text-sm text-gray-500 mt-0.5 dark:text-slate-400">{pagination.total} total leads</p>
            </div>
            <div className="flex flex-wrap gap-3">
                <button
                onClick={handleExport}
                disabled={exporting}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                <Download size={15} /> {exporting ? 'Exporting...' : 'Export CSV'}
                </button>
                <button
                onClick={handleAddNew}
                className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                <Plus size={15} /> Add Lead
                </button>
            </div>
            </div>

            {/* Filters */}
            <LeadFiltersBar filters={filters} onChange={handleFilterChange} />

            {error && (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                {error}
            </div>
            )}

            {/* Table */}
            {loading ? (
            <div className="text-center py-16 text-gray-400 dark:text-slate-400">
                <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-sm">Loading leads...</p>
            </div>
            ) : (
            <>
                <LeadsTable
                leads={leads}
                isAdmin={isAdmin}
                onEdit={handleEdit}
                onDelete={handleDelete}
                />
                <Pagination
                pagination={pagination}
                onPageChange={page => handleFilterChange({ page })}
                />
            </>
            )}
        </main>

        {/* Modal */}
        {modalOpen && (
            <LeadModal
            lead={editingLead}
            onClose={() => setModalOpen(false)}
            onSave={handleSave}
            />
        )}
        </div>
    );
};

export default DashboardPage;
