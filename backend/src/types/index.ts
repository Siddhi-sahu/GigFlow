import { Request } from 'express';

export interface AuthPayload {
  id: string;
  role: 'admin' | 'sales';
}

export interface AuthRequest extends Request {
  user?: AuthPayload;
}

export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Lost';
export type LeadSource = 'Website' | 'Instagram' | 'Referral';
export type UserRole = 'admin' | 'sales';