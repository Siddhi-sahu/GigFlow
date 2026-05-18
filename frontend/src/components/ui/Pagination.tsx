import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PaginationMeta } from '../../types';

interface Props {
    pagination: PaginationMeta;
    onPageChange: (page: number) => void;
}

const Pagination = ({ pagination, onPageChange }: Props) => {
    const { page, totalPages, total, limit } = pagination;
    const from = (page - 1) * limit + 1;
    const to   = Math.min(page * limit, total);

    if (totalPages <= 1) return null;

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mt-4">
        <p className="text-sm text-gray-500 dark:text-slate-400">
            Showing {from}–{to} of {total} leads
        </p>
        <div className="flex items-center gap-1">
            <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className="p-1.5 rounded border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
            <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
                key={p}
                onClick={() => onPageChange(p)}
                className={`w-8 h-8 rounded border text-sm font-medium transition ${
                p === page
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
            >
                {p}
            </button>
            ))}
            <button
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages}
            className="p-1.5 rounded border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
            <ChevronRight size={16} />
            </button>
        </div>
        </div>
    );
};

export default Pagination;
