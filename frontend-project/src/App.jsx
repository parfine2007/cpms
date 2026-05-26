import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Car from './pages/Car';
import Service from './pages/Service';
import ServiceRecord from './pages/ServiceRecord';
import Payment from './pages/Payment';
import Reports from './pages/Reports';

function App() {
    const [username, setUsername] = useState(localStorage.getItem('username') || '');

    // Synchronize auth state
    useEffect(() => {
        const stored = localStorage.getItem('username');
        if (stored) {
            setUsername(stored);
        }
    }, []);

    // Helper component for route protection
    const ProtectedRoute = ({ children }) => {
        return username ? children : <Navigate to="/login" replace />;
    };

    return (
        <Router>
            <div className="min-h-screen bg-slate-50 flex flex-col">
                <Navbar username={username} setUsername={setUsername} />
                <div className="flex-grow pb-16">
                    <Routes>
                        <Route 
                            path="/login" 
                            element={username ? <Navigate to="/dashboard" replace /> : <Login setUsername={setUsername} />} 
                        />
                        <Route 
                            path="/dashboard" 
                            element={<ProtectedRoute><Dashboard /></ProtectedRoute>} 
                        />
                        <Route 
                            path="/car" 
                            element={<ProtectedRoute><Car /></ProtectedRoute>} 
                        />
                        <Route 
                            path="/service" 
                            element={<ProtectedRoute><Service /></ProtectedRoute>} 
                        />
                        <Route 
                            path="/servicerecord" 
                            element={<ProtectedRoute><ServiceRecord /></ProtectedRoute>} 
                        />
                        <Route 
                            path="/payment" 
                            element={<ProtectedRoute><Payment /></ProtectedRoute>} 
                        />
                        <Route 
                            path="/reports" 
                            element={<ProtectedRoute><Reports /></ProtectedRoute>} 
                        />
                        {/* Default route redirect */}
                        <Route 
                            path="*" 
                            element={<Navigate to={username ? "/dashboard" : "/login"} replace />} 
                        />
                    </Routes>
                </div>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
