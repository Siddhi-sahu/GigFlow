import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginApi } from '../api/auth';
import ThemeToggle from '../components/ui/ThemeToggle';
import { getErrorMessage } from '../utils/apiError';

const LoginPage = () => {
    const { login } = useAuth();
    const navigate  = useNavigate();
    const [form, setForm]     = useState({ email: '', password: '' });
    const [error, setError]   = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
        const res = await loginApi(form.email, form.password);
        login(res.data, res.token);
        navigate('/');
        } catch (err: unknown) {
        setError(getErrorMessage(err, 'Login failed'));
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 transition-colors dark:bg-slate-950">
        <div className="absolute right-5 top-5">
            <ThemeToggle />
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800">
            <h1 className="text-2xl font-bold text-gray-800 mb-2 dark:text-white">Welcome back</h1>
            <p className="text-gray-500 mb-6 dark:text-slate-400">Sign in to your account</p>

            {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md mb-4 text-sm dark:bg-red-950/40 dark:text-red-300">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Email</label>
                <input
                type="email" required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                placeholder="you@example.com"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-slate-200">Password</label>
                <input
                type="password" required
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                placeholder="••••••••"
                />
            </div>
            <button
                type="submit" disabled={loading}
                className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 disabled:opacity-50 transition"
            >
                {loading ? 'Signing in...' : 'Sign In'}
            </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-4 dark:text-slate-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 font-medium hover:underline">Register</Link>
            </p>
        </div>
        </div>
    );
};

export default LoginPage;
