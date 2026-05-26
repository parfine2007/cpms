import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

const SERVICE_OPTIONS = [
    { code: 'SRV001', name: 'Oil Change' },
    { code: 'SRV002', name: 'Brake Pads Replacement' },
    { code: 'SRV003', name: 'Engine Diagnostics' },
    { code: 'SRV004', name: 'Wheel Alignment' },
    { code: 'SRV005', name: 'Battery Service' },
    { code: 'SRV006', name: 'Transmission Check' },
    { code: 'SRV007', name: 'Car Wash and Detailing' },
    { code: 'SRV008', name: 'Air Conditioning Service' }
];

const Service = () => {
    const [form, setForm] = useState({
        ServiceCode: '',
        ServiceName: '',
        ServicePrice: '',
        ServiceDescription: ''
    });

    const [message, setMessage] = useState({ text: '', type: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleServiceCodeChange = (e) => {
        const code = e.target.value;
        const matchedService = SERVICE_OPTIONS.find((option) => option.code === code);
        setForm({
            ...form,
            ServiceCode: code,
            ServiceName: matchedService ? matchedService.name : ''
        });
    };

    const handleServiceNameChange = (e) => {
        const name = e.target.value;
        const matchedService = SERVICE_OPTIONS.find((option) => option.name === name);
        setForm({
            ...form,
            ServiceCode: matchedService ? matchedService.code : '',
            ServiceName: name
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });
        try {
            await API.post('/service', form);
            setMessage({ text: `Service "${form.ServiceName}" added successfully!`, type: 'success' });
            setForm({ ServiceCode: '', ServiceName: '', ServicePrice: '', ServiceDescription: '' });
        } catch (err) {
            setMessage({
                text: err.response?.data?.error || "Error adding service. Ensure the Service Code is unique.",
                type: 'error'
            });
        }
    };

    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                Service Registration Form
            </h2>

            {message.text && (
                <div className={`mb-6 p-4 rounded-md text-sm border ${
                    message.type === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                }`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Service Code</label>
                        <select
                            name="ServiceCode"
                            required
                            value={form.ServiceCode}
                            onChange={handleServiceCodeChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        >
                            <option value=""> Choose Service Code </option>
                            {SERVICE_OPTIONS.map((service) => (
                                <option key={service.code} value={service.code}>
                                    {service.code}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Service Name</label>
                        <select
                            name="ServiceName"
                            required
                            value={form.ServiceName}
                            onChange={handleServiceNameChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        >
                            <option value=""> Choose Service Name </option>
                            {SERVICE_OPTIONS.map((service) => (
                                <option key={service.code} value={service.name}>
                                    {service.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Service Price (RWF)</label>
                    <input
                        type="number"
                        name="ServicePrice"
                        required
                        value={form.ServicePrice}
                        onChange={handleChange}
                        placeholder="e.g. 25000"
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Service Description</label>
                    <textarea
                        name="ServiceDescription"
                        required
                        rows="3"
                        value={form.ServiceDescription}
                        onChange={handleChange}
                        placeholder="Provide details about what this service covers..."
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                    />
                </div>

                <div>
                    <button
                        type="submit"
                        className="w-full py-3 bg-slate-900 hover:bg-black text-white font-medium rounded-md shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-800 transition duration-150"
                    >
                        Register Service
                    </button>
                </div>

                <div className="p-4 rounded-md border border-slate-200 bg-slate-50 text-sm text-slate-700">
                    After registering a service type, assign it to a car in the service record page.
                    <Link to="/servicerecord" className="ml-2 font-semibold text-slate-900 underline hover:text-black">
                        Go to Service Records
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default Service;
