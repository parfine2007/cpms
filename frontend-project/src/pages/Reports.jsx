import React, { useState, useEffect } from 'react';
import API from '../api';

const normalizeStatus = (status) => {
    if (status === 'Pending') return 'Not Paid';
    if (status === 'Paid') return 'Full Paid';
    return status || 'Not Paid';
};

const getStatusClass = (status) => {
    const normalized = normalizeStatus(status);
    if (normalized === 'Full Paid') return 'bg-green-100 text-green-800';
    if (normalized === 'Partially Paid') return 'bg-blue-100 text-blue-800';
    return 'bg-yellow-100 text-yellow-800';
};

const Reports = () => {
    const [billReport, setBillReport] = useState([]);
    const [dailyReport, setDailyReport] = useState([]);
    const [activeTab, setActiveTab] = useState('bill');

    const fetchReports = async () => {
        try {
            const billRes = await API.get('/reports/service-bill');
            setBillReport(billRes.data || []);

            const dailyRes = await API.get('/reports/daily-payment');
            setDailyReport(dailyRes.data || []);
        } catch (err) {
            console.error('Error fetching reports:', err);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const ReportTable = ({ rows, emptyMessage }) => (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 font-semibold uppercase">
                    <tr>
                        <th className="px-6 py-3">Plate Number</th>
                        <th className="px-6 py-3">Car Type</th>
                        <th className="px-6 py-3">Model</th>
                        <th className="px-6 py-3">Year</th>
                        <th className="px-6 py-3">Driver Name</th>
                        <th className="px-6 py-3">Driver Phone</th>
                        <th className="px-6 py-3">Mechanic</th>
                        <th className="px-6 py-3">Service Code</th>
                        <th className="px-6 py-3">Service Name</th>
                        <th className="px-6 py-3">Service Price</th>
                        <th className="px-6 py-3">Service Date</th>
                        <th className="px-6 py-3">Amount Paid</th>
                        <th className="px-6 py-3">Payment Status</th>
                        <th className="px-6 py-3">Payment Date</th>
                        <th className="px-6 py-3">Done By</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                    {rows.map((row, index) => {
                        const status = normalizeStatus(row.PaymentStatus);
                        return (
                            <tr key={row._id || index} className="hover:bg-slate-50 transition">
                                <td className="px-6 py-4 font-medium text-slate-900">{row.PlateNumber || 'N/A'}</td>
                                <td className="px-6 py-4">{row.carDetails?.Type || 'N/A'}</td>
                                <td className="px-6 py-4">{row.carDetails?.Model || 'N/A'}</td>
                                <td className="px-6 py-4">{row.carDetails?.ManufacturingYear || 'N/A'}</td>
                                <td className="px-6 py-4">{row.carDetails?.DriverName || 'N/A'}</td>
                                <td className="px-6 py-4">{row.carDetails?.DriverPhone || 'N/A'}</td>
                                <td className="px-6 py-4">{row.carDetails?.MechanicName || 'N/A'}</td>
                                <td className="px-6 py-4">{row.ServiceCode || 'N/A'}</td>
                                <td className="px-6 py-4">{row.serviceDetails?.ServiceName || 'N/A'}</td>
                                <td className="px-6 py-4">{row.serviceDetails?.ServicePrice ? `${Number(row.serviceDetails.ServicePrice).toLocaleString()} RWF` : 'N/A'}</td>
                                <td className="px-6 py-4">{row.ServiceDate ? new Date(row.ServiceDate).toLocaleDateString() : 'N/A'}</td>
                                <td className="px-6 py-4 font-semibold">{Number(row.AmountPaid || 0).toLocaleString()} RWF</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClass(status)}`}>
                                        {status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{row.PaymentDate ? new Date(row.PaymentDate).toLocaleDateString() : 'N/A'}</td>
                                <td className="px-6 py-4">{row.latestPayment?.ReceivedBy || 'N/A'}</td>
                            </tr>
                        );
                    })}
                    {rows.length === 0 && (
                        <tr>
                            <td colSpan="15" className="text-center py-10 text-slate-400">
                                {emptyMessage}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <h1 className="text-3xl font-extrabold text-slate-900">CRPMS Analytical Reports</h1>
                <button
                    onClick={fetchReports}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-semibold transition"
                >
                    Refresh Data
                </button>
            </div>

            <div className="flex space-x-4 border-b border-slate-200">
                <button
                    onClick={() => setActiveTab('bill')}
                    className={`py-2 px-4 border-b-2 text-sm font-medium transition ${
                        activeTab === 'bill'
                            ? 'border-black text-black'
                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                >
                    1. Service Bill Report
                </button>
                <button
                    onClick={() => setActiveTab('daily')}
                    className={`py-2 px-4 border-b-2 text-sm font-medium transition ${
                        activeTab === 'daily'
                            ? 'border-black text-black'
                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                >
                    2. Daily Service Payment Report
                </button>
            </div>

            {activeTab === 'bill' ? (
                <div className="bg-white p-6 rounded-lg shadow border border-slate-200 space-y-4">
                    <h2 className="text-xl font-bold text-slate-800">Service Bill Report</h2>
                    <p className="text-slate-500 text-sm">
                        Full report showing car details, service details, payment status, and cashier information.
                    </p>
                    <ReportTable rows={billReport} emptyMessage="No billing data found." />
                </div>
            ) : (
                <div className="bg-white p-6 rounded-lg shadow border border-slate-200 space-y-4">
                    <h2 className="text-xl font-bold text-slate-800">Daily Service Payment Report</h2>
                    <p className="text-slate-500 text-sm">
                        Paid or partially paid services with full car and service context.
                    </p>
                    <ReportTable rows={dailyReport} emptyMessage="No daily payment data found." />
                </div>
            )}
        </div>
    );
};

export default Reports;
