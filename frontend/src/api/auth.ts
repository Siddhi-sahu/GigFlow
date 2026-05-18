import api from './axios';
import { User } from '../types';

interface AuthResponse {
    success: boolean;
    data: User;
    token: string;
}

export const loginApi = async (email: string, password: string): Promise<AuthResponse> => {
    const res = await api.post<AuthResponse>('/auth/login', { email, password });
    return res.data;
};

export const registerApi = async (
  name: string, email: string, password: string, role: string
): Promise<AuthResponse> => {
    const res = await api.post<AuthResponse>('/auth/register', { name, email, password, role });
    return res.data;
};