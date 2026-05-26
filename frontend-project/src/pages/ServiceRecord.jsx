import React, { useMemo, useState, useEffect } from 'react';
import API from '../api';

const PAYMENT_STATUS_OPTIONS = ['Not Paid', 'Partially Paid', 'Full Paid'];

const normalizeStatus = (status) => {
    if (status === 'Pending') return 'Not Paid';
    if (status === 'Paid') return 'Full Paid';
    return status || 'Not Paid';
};

const statusPillClass = (status) => {
    const normalized = normalizeStatus(status);
    if (normalized === 'Full Paid') return 'bg-green-100 text-green-800';
    if (normalized === 'Partially Paid') return 'bg-blue-100 text-blue-800';
    return 'bg-yellow-100 text-yellow-800';
};

const defaultForm = {
    PlateNumber: '',
    ServiceCode: '',
    ServiceDate: '',
    AmountPaid: '',
    PaymentDate: '',
    PaymentStatus: 'Not Paid'
};

const ServiceRecord = () => {
    const [serviceRecords, setServiceRecords] = useState([]);
    const [cars, setCars] = useState([]);
    const [services, setServices] = useState([]);
    const [form, setForm] = useState({ ...defaultForm });
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState({ text: '', type: '' });

    const fetchServiceRecords = async () => {
        try {
            const res = await API.get('/servicerecord');
            setServiceRecords(res.data || []);
        } catch (err) {
            console.error('Failed to fetch service records:', err);
        }
    };

    const fetchCars = async () => {
        try {
            const res = await API.get('/car');
            setCars(res.data || []);
        } catch (err) {
            console.error('Failed to fetch cars:', err);
        }
    };

    const fetchServices = async () => {
        try {
            const res = await API.get('/service');
            setServices(res.data || []);
        } catch (err) {
            console.error('Failed to fetch services:', err);
        }
    };

    useEffect(() => {
        fetchServiceRecords();
        fetchCars();
        fetchServices();
    }, []);

    const carMap = useMemo(() => {
        return cars.reduce((acc, car) => {
            acc[car.PlateNumber] = car;
            return acc;
        }, {});
    }, [cars]);

    const serviceMap = useMemo(() => {
        return services.reduce((acc, service) => {
            acc[service.ServiceCode] = service;
            return acc;
        }, {});
    }, [services]);

    const selectedCar = useMemo(
        () => carMap[form.PlateNumber],
        [carMap, form.PlateNumber]
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const resetForm = () => {
        setForm({ ...defaultForm });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });

        try {
            if (editId) {
                await API.put(`/servicerecord/${editId}`, form);
                setMessage({ text: 'Service record updated successfully!', type: 'success' });
                setEditId(null);
            } else {
                await API.post('/servicerecord', form);
                setMessage({ text: 'Service record created successfully!', type: 'success' });
            }

            resetForm();
            fetchServiceRecords();
        } catch (err) {
            setMessage({
                text: err.response?.data?.error || 'Error saving service record.',
                type: 'error'
            });
        }
    };

    const handleEdit = (serviceRecord) => {
        setEditId(serviceRecord._id);
        setForm({
            PlateNumber: serviceRecord.PlateNumber || '',
            ServiceCode: serviceRecord.ServiceCode || '',
            ServiceDate: serviceRecord.ServiceDate ? new Date(serviceRecord.ServiceDate).toISOString().split('T')[0] : '',
            AmountPaid: serviceRecord.AmountPaid ?? '',
            PaymentDate: serviceRecord.PaymentDate ? new Date(serviceRecord.PaymentDate).toISOString().split('T')[0] : '',
            PaymentStatus: normalizeStatus(serviceRecord.PaymentStatus)
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this service record?')) {
            try {
                await API.delete(`/servicerecord/${id}`);
                setMessage({ text: 'Service record deleted successfully!', type: 'success' });
                fetchServiceRecords();
            } catch (err) {
                setMessage({ text: 'Failed to delete service record.', type: 'error' });
            }
        }
    };

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                    {editId ? 'Update Service Record' : 'Add Service Record'}
                </h2>

                {message.text && (
                    <div className={`mb-6 p-4 rounded-md text-sm border ${
                        message.type === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                    }`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Car Plate Number</label>
                        <select
                            name="PlateNumber"
                            required
                            value={form.PlateNumber}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        >
                            <option value="">-- Choose Car --</option>
                            {cars.map((car) => (
                                <option key={car._id || car.PlateNumber} value={car.PlateNumber}>
                                    {car.PlateNumber}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Driver Name</label>
                        <input
                            type="text"
                            value={selectedCar?.DriverName || ''}
                            readOnly
                            placeholder="Auto-filled from selected car"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Driver Phone</label>
                        <input
                            type="text"
                            value={selectedCar?.DriverPhone || ''}
                            readOnly
                            placeholder="Auto-filled from selected car"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Service Code</label>
                        <select
                            name="ServiceCode"
                            required
                            value={form.ServiceCode}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        >
                            <option value="">-- Choose Service Code --</option>
                            {services.map((service) => (
                                <option key={service._id || service.ServiceCode} value={service.ServiceCode}>
                                    {service.ServiceCode}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Service Name</label>
                        <input
                            type="text"
                            value={serviceMap[form.ServiceCode]?.ServiceName || ''}
                            readOnly
                            placeholder="Auto-filled from selected service"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-700"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Service Date</label>
                        <input
                            type="date"
                            name="ServiceDate"
                            required
                            value={form.ServiceDate}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Amount Paid (RWF)</label>
                        <input
                            type="number"
                            name="AmountPaid"
                            required
                            value={form.AmountPaid}
                            onChange={handleChange}
                            placeholder="e.g. 15000"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Payment Date</label>
                        <input
                            type="date"
                            name="PaymentDate"
                            value={form.PaymentDate}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Payment Status</label>
                        <select
                            name="PaymentStatus"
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

                    <div className="md:col-span-3 flex space-x-4">
                        <button
                            type="submit"
                            className="flex-1 py-3 bg-slate-900 hover:bg-black text-white font-medium rounded-md shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-800 transition duration-150"
                        >
                            {editId ? 'Update Service Record' : 'Create Service Record'}
                        </button>
                        {editId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditId(null);
                                    resetForm();
                                }}
                                className="px-6 py-3 bg-slate-300 hover:bg-slate-400 text-slate-800 font-medium rounded-md transition duration-150"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 overflow-hidden">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">
                    Existing Service Records
                </h2>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                        <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-3">Plate Number</th>
                                <th className="px-6 py-3">Driver Name</th>
                                <th className="px-6 py-3">Driver Phone</th>
                                <th className="px-6 py-3">Service Code</th>
                                <th className="px-6 py-3">Service Name</th>
                                <th className="px-6 py-3">Service Date</th>
                                <th className="px-6 py-3">Amount Paid</th>
                                <th className="px-6 py-3">Payment Status</th>
                                <th className="px-6 py-3">Payment Date</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-700">
                            {serviceRecords.map((serviceRecord) => {
                                const status = normalizeStatus(serviceRecord.PaymentStatus);
                                const car = serviceRecord.carDetails || carMap[serviceRecord.PlateNumber];
                                const service = serviceRecord.serviceDetails || serviceMap[serviceRecord.ServiceCode];

                                return (
                                    <tr key={serviceRecord._id} className="hover:bg-slate-50 transition duration-150">
                                        <td className="px-6 py-4 font-medium text-slate-900">{serviceRecord.PlateNumber || 'N/A'}</td>
                                        <td className="px-6 py-4">{car?.DriverName || 'N/A'}</td>
                                        <td className="px-6 py-4">{car?.DriverPhone || 'N/A'}</td>
                                        <td className="px-6 py-4">{serviceRecord.ServiceCode || 'N/A'}</td>
                                        <td className="px-6 py-4">{service?.ServiceName || 'N/A'}</td>
                                        <td className="px-6 py-4">{serviceRecord.ServiceDate ? new Date(serviceRecord.ServiceDate).toLocaleDateString() : 'N/A'}</td>
                                        <td className="px-6 py-4 font-semibold">{Number(serviceRecord.AmountPaid || 0).toLocaleString()} RWF</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusPillClass(status)}`}>
                                                {status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">{serviceRecord.PaymentDate ? new Date(serviceRecord.PaymentDate).toLocaleDateString() : 'N/A'}</td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            <button
                                                onClick={() => handleEdit(serviceRecord)}
                                                className="px-3 py-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded text-xs font-semibold transition"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(serviceRecord._id)}
                                                className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded text-xs font-semibold transition"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                            {serviceRecords.length === 0 && (
                                <tr>
                                    <td colSpan="10" className="text-center py-10 text-slate-400">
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

export default ServiceRecord;
