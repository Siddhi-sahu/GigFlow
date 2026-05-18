import api from './axios';
import { LeadsResponse, Lead, LeadFilters, LeadInput } from '../types';

const buildLeadParams = (filters: Partial<LeadFilters>): URLSearchParams => {
    const params = new URLSearchParams();
    if (filters.status)  params.append('status', filters.status);
    if (filters.source)  params.append('source', filters.source);
    if (filters.search)  params.append('search', filters.search);
    if (filters.sort)    params.append('sort', filters.sort);
    if (filters.page)    params.append('page', String(filters.page));
    params.append('limit', '10');

    return params;
};

export const getLeadsApi = async (filters: Partial<LeadFilters>): Promise<LeadsResponse> => {
    const params = buildLeadParams(filters);

    const res = await api.get<LeadsResponse>(`/leads?${params.toString()}`);
    return res.data;
};

export const createLeadApi = async (data: LeadInput): Promise<{ data: Lead }> => {
    const res = await api.post<{ data: Lead }>('/leads', data);
    return res.data;
};

export const updateLeadApi = async (id: string, data: LeadInput): Promise<{ data: Lead }> => {
    const res = await api.put<{ data: Lead }>(`/leads/${id}`, data);
    return res.data;
};

export const deleteLeadApi = async (id: string): Promise<void> => {
    await api.delete(`/leads/${id}`);
};

export const exportLeadsCSV = async (filters: Partial<LeadFilters>): Promise<void> => {
    const params = buildLeadParams(filters);
    params.delete('page');
    params.delete('limit');
    const response = await api.get<Blob>(`/leads/export?${params.toString()}`, {
        responseType: 'blob',
    });

    const url = URL.createObjectURL(response.data);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', 'leads.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};
