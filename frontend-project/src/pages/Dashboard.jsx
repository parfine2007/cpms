import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

const normalizeStatus = (status) => {
    if (status === 'Pending') return 'Not Paid';
    if (status === 'Paid') return 'Full Paid';
    return status || 'Not Paid';
};

const Dashboard = () => {
    const [records, setRecords] = useState([]);
    const [error, setError] = useState('');

    const fetchRecords = async () => {
        setError('');
        try {
            const response = await API.get('/servicerecord');
            setRecords(response.data || []);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to load dashboard data.');
        }
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    const stats = useMemo(() => {
        const totalRecords = records.length;
        const fullPaidRecords = records.filter((record) => normalizeStatus(record.PaymentStatus) === 'Full Paid').length;
        const partiallyPaidRecords = records.filter((record) => normalizeStatus(record.PaymentStatus) === 'Partially Paid').length;
        const notPaidRecords = records.filter((record) => normalizeStatus(record.PaymentStatus) === 'Not Paid').length;
        const totalRevenue = records
            .filter((record) => normalizeStatus(record.PaymentStatus) === 'Full Paid' || normalizeStatus(record.PaymentStatus) === 'Partially Paid')
            .reduce((sum, record) => sum + (Number(record.AmountPaid) || 0), 0);
        const recordsWithPaymentDate = records.filter((record) => Boolean(record.PaymentDate)).length;
        const averageAmountPaid = totalRecords === 0 ? 0 : totalRevenue / totalRecords;

        return { totalRecords, fullPaidRecords, partiallyPaidRecords, notPaidRecords, totalRevenue, recordsWithPaymentDate, averageAmountPaid };
    }, [records]);

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900">Dashboard</h1>
                    <p className="text-slate-500 text-sm mt-1">Quick overview of your CRPMS operations.</p>
                </div>
                <button
                    type="button"
                    onClick={fetchRecords}
                    className="px-4 py-2 bg-slate-900 hover:bg-black text-white rounded-md text-sm font-semibold transition"
                >
                    Refresh
                </button>
            </div>

            {error && (
                <div className="p-4 rounded-md border border-red-200 bg-red-50 text-red-700 text-sm">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500">Total Service Records</p>
                    <p className="text-3xl font-bold text-slate-900 mt-2">{stats.totalRecords}</p>
                </div>
                <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500">Full Paid Records</p>
                    <p className="text-3xl font-bold text-green-600 mt-2">{stats.fullPaidRecords}</p>
                </div>
                <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500">Partially Paid Records</p>
                    <p className="text-3xl font-bold text-blue-600 mt-2">{stats.partiallyPaidRecords}</p>
                </div>
                <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500">Not Paid Records</p>
                    <p className="text-3xl font-bold text-amber-600 mt-2">{stats.notPaidRecords}</p>
                </div>
                <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500">Total Revenue (Full + Partial)</p>
                    <p className="text-3xl font-bold text-slate-900 mt-2">{stats.totalRevenue.toLocaleString()} RWF</p>
                </div>
                <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500">Records With Payment Date</p>
                    <p className="text-3xl font-bold text-slate-900 mt-2">{stats.recordsWithPaymentDate}</p>
                </div>
                <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500">Average Amount (RWF)</p>
                    <p className="text-3xl font-bold text-slate-900 mt-2">{Math.round(stats.averageAmountPaid).toLocaleString()}</p>
                </div>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5">
                <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                    <Link to="/car" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md text-sm font-medium transition">
                        Add Car
                    </Link>
                    <Link to="/service" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md text-sm font-medium transition">
                        Add Service
                    </Link>
                    <Link to="/servicerecord" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md text-sm font-medium transition">
                        Add Service Record
                    </Link>
                    <Link to="/payment" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md text-sm font-medium transition">
                        Add Payment
                    </Link>
                    <Link to="/reports" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md text-sm font-medium transition">
                        View Reports
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
