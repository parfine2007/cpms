import React, { useMemo, useState, useEffect } from 'react';
import API from '../api';

const PAYMENT_STATUS_OPTIONS = ['Not Paid', 'Partially Paid', 'Full Paid'];

const normalizeStatus = (status) => {
    if (status === 'Pending') return 'Not Paid';
    if (status === 'Paid') return 'Full Paid';
    return status || 'Not Paid';
};

const Payment = () => {
    const [serviceRecords, setServiceRecords] = useState([]);
    const [form, setForm] = useState({
        RecordID: '',
        PaymentDate: '',
        ReceivedBy: '',
        PaymentStatus: 'Full Paid'
    });
    const [message, setMessage] = useState({ text: '', type: '' });

    const fetchServiceRecords = async () => {
        try {
            const res = await API.get('/servicerecord');
            setServiceRecords(res.data || []);
        } catch (err) {
            console.error('Failed to fetch service records:', err);
        }
    };

    useEffect(() => {
        fetchServiceRecords();
    }, []);

    const selectedServiceRecord = useMemo(
        () => serviceRecords.find((record) => record._id === form.RecordID),
        [serviceRecords, form.RecordID]
    );

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });
        try {
            await API.post('/payment', form);
            setMessage({ text: 'Payment recorded successfully!', type: 'success' });
            setForm({ RecordID: '', PaymentDate: '', ReceivedBy: '', PaymentStatus: 'Full Paid' });
            fetchServiceRecords();
        } catch (err) {
            setMessage({
                text: err.response?.data?.error || 'Error recording payment.',
                type: 'error'
            });
        }
    };

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-md border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                    Payment Entry Form
                </h2>

                {message.text && (
                    <div className={`mb-6 p-4 rounded-md text-sm border ${
                        message.type === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                    }`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Select Service Record</label>
                        <select
                            name="RecordID"
                            required
                            value={form.RecordID}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        >
                            <option value="">-- Choose Service Record --</option>
                            {serviceRecords.map((serviceRecord) => (
                                <option key={serviceRecord._id} value={serviceRecord._id}>
                                    Plate: {serviceRecord.PlateNumber || 'N/A'} | Type: {serviceRecord.carDetails?.Type || 'N/A'} | Model: {serviceRecord.carDetails?.Model || 'N/A'} | Driver: {serviceRecord.carDetails?.DriverName || 'N/A'} | Service: {serviceRecord.ServiceCode || 'N/A'} - {serviceRecord.serviceDetails?.ServiceName || 'N/A'} | Amount: {Number(serviceRecord.AmountPaid || 0).toLocaleString()} RWF | Status: {normalizeStatus(serviceRecord.PaymentStatus)}
                                </option>
                            ))}
                        </select>
                    </div>

                    {selectedServiceRecord && (
                        <div className="p-4 rounded-md border border-slate-200 bg-slate-50">
                            <h3 className="text-sm font-semibold text-slate-800 mb-3">Selected Car & Service Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-slate-700">
                                <p><span className="font-semibold">Plate:</span> {selectedServiceRecord.PlateNumber || 'N/A'}</p>
                                <p><span className="font-semibold">Type:</span> {selectedServiceRecord.carDetails?.Type || 'N/A'}</p>
                                <p><span className="font-semibold">Model:</span> {selectedServiceRecord.carDetails?.Model || 'N/A'}</p>
                                <p><span className="font-semibold">Year:</span> {selectedServiceRecord.carDetails?.ManufacturingYear || 'N/A'}</p>
                                <p><span className="font-semibold">Driver Name:</span> {selectedServiceRecord.carDetails?.DriverName || 'N/A'}</p>
                                <p><span className="font-semibold">Driver Phone:</span> {selectedServiceRecord.carDetails?.DriverPhone || 'N/A'}</p>
                                <p><span className="font-semibold">Mechanic:</span> {selectedServiceRecord.carDetails?.MechanicName || 'N/A'}</p>
                                <p><span className="font-semibold">Service Code:</span> {selectedServiceRecord.ServiceCode || 'N/A'}</p>
                                <p><span className="font-semibold">Service Name:</span> {selectedServiceRecord.serviceDetails?.ServiceName || 'N/A'}</p>
                                <p><span className="font-semibold">Service Date:</span> {selectedServiceRecord.ServiceDate ? new Date(selectedServiceRecord.ServiceDate).toLocaleDateString() : 'N/A'}</p>
                                <p><span className="font-semibold">Amount:</span> {Number(selectedServiceRecord.AmountPaid || 0).toLocaleString()} RWF</p>
                                <p><span className="font-semibold">Current Status:</span> {normalizeStatus(selectedServiceRecord.PaymentStatus)}</p>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Payment Date</label>
                            <input
                                type="date"
                                name="PaymentDate"
                                required
                                value={form.PaymentDate}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Received By</label>
                            <input
                                type="text"
                                name="ReceivedBy"
                                required
                                value={form.ReceivedBy}
                                onChange={handleChange}
                                placeholder="e.g. Marie Keza"
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Payment Status</label>
                            <select
                                name="PaymentStatus"
                                required
                                value={form.PaymentStatus}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                            >
                                {PAYMENT_STATUS_OPTIONS.map((status) => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="w-full py-3 bg-slate-900 hover:bg-black text-white font-medium rounded-md shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-800 transition duration-150"
                        >
                            Submit Payment
                        </button>
                    </div>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 overflow-hidden">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Payment Status Overview</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                        <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-3">Plate</th>
                                <th className="px-6 py-3">Car Type</th>
                                <th className="px-6 py-3">Model</th>
                                <th className="px-6 py-3">Year</th>
                                <th className="px-6 py-3">Driver Name</th>
                                <th className="px-6 py-3">Driver Phone</th>
                                <th className="px-6 py-3">Mechanic</th>
                                <th className="px-6 py-3">Service Code</th>
                                <th className="px-6 py-3">Service Name</th>
                                <th className="px-6 py-3">Service Date</th>
                                <th className="px-6 py-3">Amount</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Payment Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-700">
                            {serviceRecords.map((serviceRecord) => (
                                <tr key={serviceRecord._id} className="hover:bg-slate-50 transition duration-150">
                                    <td className="px-6 py-4 font-medium text-slate-900">{serviceRecord.PlateNumber || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.carDetails?.Type || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.carDetails?.Model || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.carDetails?.ManufacturingYear || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.carDetails?.DriverName || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.carDetails?.DriverPhone || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.carDetails?.MechanicName || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.ServiceCode || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.serviceDetails?.ServiceName || 'N/A'}</td>
                                    <td className="px-6 py-4">{serviceRecord.ServiceDate ? new Date(serviceRecord.ServiceDate).toLocaleDateString() : 'N/A'}</td>
                                    <td className="px-6 py-4">{Number(serviceRecord.AmountPaid || 0).toLocaleString()} RWF</td>
                                    <td className="px-6 py-4">{normalizeStatus(serviceRecord.PaymentStatus)}</td>
                                    <td className="px-6 py-4">{serviceRecord.PaymentDate ? new Date(serviceRecord.PaymentDate).toLocaleDateString() : 'N/A'}</td>
                                </tr>
                            ))}
                            {serviceRecords.length === 0 && (
                                <tr>
                                    <td colSpan="13" className="text-center py-10 text-slate-400">
                                        No service records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Payment;
