import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const Login = ({ setUsername }) => {
    const [isRegister, setIsRegister] = useState(false);
    const [isRecovery, setIsRecovery] = useState(false);
    
    const [form, setForm] = useState({ fullName: '', username: '', password: '', newPassword: '' });
    const [message, setMessage] = useState({ text: '', type: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });
        try {
            const res = await API.post('/auth/login', {
                username: form.username.trim(),
                password: form.password
            });
            setUsername(res.data.username);
            localStorage.setItem('username', res.data.username);
            navigate('/dashboard');
        } catch (err) {
            setMessage({ 
                text: err.response?.data?.error || "Login failed. Check your credentials.", 
                type: 'error' 
            });
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });
        try {
            const res = await API.post('/auth/register', {
                fullName: form.fullName,
                username: form.username.trim(),
                password: form.password
            });
            setMessage({ text: res.data.message + " You can now log in.", type: 'success' });
            setIsRegister(false);
            setForm({ fullName: '', username: '', password: '', newPassword: '' });
        } catch (err) {
            setMessage({ 
                text: err.response?.data?.error || "Registration failed.", 
                type: 'error' 
            });
        }
    };

    const handleRecovery = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });
        try {
            const res = await API.post('/auth/reset-password', { 
                username: form.username.trim(),
                newPassword: form.newPassword
            });
            setMessage({ text: res.data.message, type: 'success' });
            setIsRecovery(false);
            setForm({ fullName: '', username: '', password: '', newPassword: '' });
        } catch (err) {
            setMessage({ 
                text: err.response?.data?.error || "Failed to reset password.", 
                type: 'error' 
            });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-black py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white/95 backdrop-blur-md p-10 rounded-2xl shadow-2xl border border-white/20 transition-all duration-300 hover:shadow-slate-500/20">
                
                {/* Visual Header / Logo */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-12 transition-all duration-300 mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h2 className="text-center text-3xl font-extrabold text-slate-900 tracking-tight">
                        {isRecovery ? "Recover Access" : isRegister ? "Create Account" : "Sign In to CRPMS"}
                    </h2>
                    <p className="mt-2 text-center text-sm text-slate-500">
                        {isRecovery 
                            ? "Enter your credentials to regain access" 
                            : isRegister 
                                ? "Register a new administrative account" 
                                : "Enter your username and password below"}
                    </p>
                </div>

                {/* Status Message */}
                {message.text && (
                    <div className={`p-4 rounded-xl text-sm border font-medium flex items-center space-x-2 animate-fade-in ${
                        message.type === 'error' 
                            ? 'bg-red-50 text-red-700 border-red-200' 
                            : 'bg-green-50 text-green-700 border-green-200'
                    }`}>
                        <span>{message.type === 'error' ? '❌' : '✨'}</span>
                        <p>{message.text}</p>
                    </div>
                )}

                {isRecovery ? (
                    <form className="mt-8 space-y-6" onSubmit={handleRecovery}>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Confirm Username</label>
                                <input
                                    name="username"
                                    type="text"
                                    required
                                    value={form.username}
                                    onChange={handleChange}
                                    className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-slate-200 placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 sm:text-sm transition-all"
                                    placeholder="e.g. adeline"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">New Secure Password</label>
                                <input
                                    name="newPassword"
                                    type="password"
                                    required
                                    value={form.newPassword}
                                    onChange={handleChange}
                                    className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-slate-200 placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 sm:text-sm transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-slate-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all shadow-md hover:shadow-lg"
                            >
                                Reset Password
                            </button>
                        </div>
                        <div className="text-center">
                            <button 
                                type="button" 
                                onClick={() => { setIsRecovery(false); setMessage({ text: '', type: '' }); }} 
                                className="text-sm font-semibold text-slate-600 hover:text-black transition-colors"
                            >
                                Back to Login
                            </button>
                        </div>
                    </form>
                ) : (
                    <form className="mt-8 space-y-6" onSubmit={isRegister ? handleRegister : handleLogin}>
                        <div className="space-y-4">
                            
                            {/* FULL NAME FIELD: ONLY SHOWN ON REGISTRATION */}
                            {isRegister && (
                                <div className="transition-all duration-300">
                                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Full Name</label>
                                    <input
                                        name="fullName"
                                        type="text"
                                        required
                                        value={form.fullName}
                                        onChange={handleChange}
                                        className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-slate-200 placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 sm:text-sm transition-all"
                                        placeholder="e.g. Ange Parfine"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Username</label>
                                <input
                                    name="username"
                                    type="text"
                                    required
                                    value={form.username}
                                    onChange={handleChange}
                                    className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-slate-200 placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 sm:text-sm transition-all"
                                    placeholder="e.g. micaparfine"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">Password</label>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    value={form.password}
                                    onChange={handleChange}
                                    className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-slate-200 placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 sm:text-sm transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <div>
                                <button
                                    type="button"
                                    onClick={() => { setIsRegister(!isRegister); setMessage({ text: '', type: '' }); }}
                                    className="font-semibold text-slate-700 hover:text-black transition-colors"
                                >
                                    {isRegister ? "Already registered? Login" : "No account? Register here"}
                                </button>
                            </div>
                            {!isRegister && (
                                <div>
                                    <button
                                        type="button"
                                        onClick={() => { setIsRecovery(true); setMessage({ text: '', type: '' }); }}
                                        className="font-semibold text-orange-600 hover:text-orange-500 transition-colors"
                                    >
                                        Forgot password?
                                    </button>
                                </div>
                            )}
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-slate-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all shadow-md hover:shadow-lg"
                            >
                                {isRegister ? "Register Account" : "Sign In"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Login;
