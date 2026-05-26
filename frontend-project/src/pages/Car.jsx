import React, { useEffect, useState } from 'react';
import API from '../api';

const CAR_TYPE_OPTIONS = [
    'Sedan',
    'Hatchback',
    'Coupe',
    'Wagon',
    'Crossover',
    'Pickup Truck',
    'Minivan',
    'Microcar',
    'Limousine',
    'Roadster'
];

const CAR_MODEL_OPTIONS = [
    'Tesla',
    'BMW 3 Series',
    'Honda Civic',
    'Kia Telluride',
    'Jeep Wrangler',
    'Porsche 911',
    'Mazda MX-5 Miata'
];

const Car = () => {
    const [form, setForm] = useState({
        PlateNumber: '',
        Type: '',
        Model: '',
        ManufacturingYear: '',
        DriverName: '',
        DriverPhone: '',
        MechanicName: ''
    });

    const [cars, setCars] = useState([]);
    const [loadingCars, setLoadingCars] = useState(true);
    const [message, setMessage] = useState({ text: '', type: '' });

    const isValidRwandaPhone = (phone) => /^07(3|8|9)\d{7}$/.test(phone);

    const fetchCars = async () => {
        setLoadingCars(true);
        try {
            const res = await API.get('/car');
            setCars(res.data || []);
        } catch (err) {
            console.error("Failed to fetch cars:", err);
        } finally {
            setLoadingCars(false);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });

        if (!isValidRwandaPhone(form.DriverPhone)) {
            setMessage({
                text: "Phone number must start with 073, 078, or 079 and contain 10 digits.",
                type: 'error'
            });
            return;
        }

        try {
            await API.post('/car', form);
            setMessage({ text: `Car ${form.PlateNumber} registered successfully!`, type: 'success' });
            setForm({
                PlateNumber: '',
                Type: '',
                Model: '',
                ManufacturingYear: '',
                DriverName: '',
                DriverPhone: '',
                MechanicName: ''
            });
            fetchCars();
        } catch (err) {
            setMessage({ 
                text: err.response?.data?.error || "Error registering car. Make sure Plate Number is unique.", 
                type: 'error' 
            });
        }
    };

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                    Car Registration Form
                </h2>

                {message.text && (
                    <div className={`mb-6 p-4 rounded-md text-sm border ${
                        message.type === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'
                    }`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Plate Number</label>
                        <input
                            type="text"
                            name="PlateNumber"
                            required
                            value={form.PlateNumber}
                            onChange={handleChange}
                            placeholder="e.g. RAB 123 A"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Car Type</label>
                        <select
                            name="Type"
                            required
                            value={form.Type}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        >
                            <option value="">-- Choose Car Type --</option>
                            {CAR_TYPE_OPTIONS.map((typeOption) => (
                                <option key={typeOption} value={typeOption}>
                                    {typeOption}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Model</label>
                        <select
                            name="Model"
                            required
                            value={form.Model}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        >
                            <option value="">-- Choose Car Model --</option>
                            {CAR_MODEL_OPTIONS.map((modelOption) => (
                                <option key={modelOption} value={modelOption}>
                                    {modelOption}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Manufacturing Year</label>
                        <input
                            type="number"
                            name="ManufacturingYear"
                            required
                            value={form.ManufacturingYear}
                            onChange={handleChange}
                            placeholder="e.g. 2020"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        />
                    </div>


                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Driver Name (Optional)</label>
                        <input
                            type="text"
                            name="DriverName"
                            value={form.DriverName}
                            onChange={handleChange}
                            placeholder="e.g. Alice Uwase"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Driver Phone Number</label>
                        <input
                            type="text"
                            name="DriverPhone"
                            required
                            value={form.DriverPhone}
                            onChange={handleChange}
                            placeholder="e.g. 0788888888"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Assigned Mechanic Name</label>
                        <input
                            type="text"
                            name="MechanicName"
                            required
                            value={form.MechanicName}
                            onChange={handleChange}
                            placeholder="e.g. John Doe"
                            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-slate-800 transition duration-150"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            className="w-full py-3 bg-slate-900 hover:bg-black text-white font-medium rounded-md shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-800 transition duration-150"
                        >
                            Register Car
                        </button>
                    </div>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 overflow-hidden">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Registered Cars</h2>
                {loadingCars ? (
                    <p className="text-slate-500 text-sm">Loading registered cars...</p>
                ) : cars.length === 0 ? (
                    <p className="text-slate-500 text-sm">No cars registered yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                            <thead className="bg-slate-50 text-slate-600 uppercase font-semibold">
                                <tr>
                                    <th className="px-6 py-3">Plate Number</th>
                                    <th className="px-6 py-3">Type</th>
                                    <th className="px-6 py-3">Model</th>
                                    <th className="px-6 py-3">Year</th>
                                    <th className="px-6 py-3">Driver Name</th>
                                    <th className="px-6 py-3">Driver Phone</th>
                                    <th className="px-6 py-3">Mechanic Name</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                                {cars.map((car) => (
                                    <tr key={car._id || car.PlateNumber} className="hover:bg-slate-50 transition duration-150">
                                        <td className="px-6 py-4 font-medium text-slate-900">{car.PlateNumber}</td>
                                        <td className="px-6 py-4">{car.Type}</td>
                                        <td className="px-6 py-4">{car.Model}</td>
                                        <td className="px-6 py-4">{car.ManufacturingYear}</td>
                                        <td className="px-6 py-4">{car.DriverName || 'N/A'}</td>
                                        <td className="px-6 py-4">{car.DriverPhone}</td>
                                        <td className="px-6 py-4">{car.MechanicName}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Car;
