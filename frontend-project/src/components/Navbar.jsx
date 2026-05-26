import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';

const Navbar = ({ username, setUsername }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await API.post('/auth/logout');
            setUsername('');
            localStorage.removeItem('username');
            navigate('/login');
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    return (
        <nav className="bg-slate-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to={username ? "/dashboard" : "/login"} className="text-xl font-bold text-white tracking-wider">
                            CRPMS Admin
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {username ? (
                                <>
                                    <Link to="/dashboard" className="hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium transition duration-150">Dashboard</Link>
                                    <Link to="/car" className="hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium transition duration-150">Cars</Link>
                                    <Link to="/service" className="hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium transition duration-150">Services</Link>
                                    <Link to="/servicerecord" className="hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium transition duration-150">Service Records</Link>
                                    <Link to="/payment" className="hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium transition duration-150">Payments</Link>
                                    <Link to="/reports" className="hover:bg-slate-800 px-3 py-2 rounded-md text-sm font-medium transition duration-150">Reports</Link>
                                    <span className="text-slate-400 text-sm px-3 py-2">Welcome, <strong className="text-white">{username}</strong></span>
                                    <button 
                                        onClick={handleLogout}
                                        className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md text-sm font-medium transition duration-150 shadow"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link to="/login" className="bg-slate-800 hover:bg-black px-4 py-2 rounded-md text-sm font-medium transition duration-150 shadow">
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
