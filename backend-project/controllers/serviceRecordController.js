const mongoose = require('mongoose');
const ServiceRecord = require('../models/ServiceRecord');
const Car = require('../models/Car');
const Service = require('../models/Service');

const normalizePaymentStatus = (status) => {
    if (status === 'Paid') return 'Full Paid';
    if (status === 'Pending') return 'Not Paid';
    return status;
};

const buildServiceRecordDetailsPipeline = (prefixStages = []) => ([
    ...prefixStages,
    {
        $lookup: {
            from: 'cars',
            localField: 'PlateNumber',
            foreignField: 'PlateNumber',
            as: 'carDetails'
        }
    },
    { $unwind: { path: '$carDetails', preserveNullAndEmptyArrays: true } },
    {
        $lookup: {
            from: 'services',
            localField: 'ServiceCode',
            foreignField: 'ServiceCode',
            as: 'serviceDetails'
        }
    },
    { $unwind: { path: '$serviceDetails', preserveNullAndEmptyArrays: true } },
    {
        $lookup: {
            from: 'payments',
            localField: '_id',
            foreignField: 'RecordID',
            as: 'paymentDetails'
        }
    },
    {
        $addFields: {
            latestPayment: { $arrayElemAt: ['$paymentDetails', -1] }
        }
    },
    { $sort: { ServiceDate: -1, _id: -1 } }
]);

const getServiceRecordWithDetails = async (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) return null;

    const [serviceRecord] = await ServiceRecord.aggregate(
        buildServiceRecordDetailsPipeline([
            { $match: { _id: new mongoose.Types.ObjectId(id) } }
        ])
    );
    return serviceRecord || null;
};

const validateLinks = async (payload) => {
    if (payload.PlateNumber) {
        const car = await Car.findOne({ PlateNumber: payload.PlateNumber });
        if (!car) {
            throw new Error(`Car with plate number "${payload.PlateNumber}" does not exist.`);
        }
    }

    if (payload.ServiceCode) {
        const service = await Service.findOne({ ServiceCode: payload.ServiceCode });
        if (!service) {
            throw new Error(`Service with code "${payload.ServiceCode}" does not exist.`);
        }
    }
};

exports.addServiceRecord = async (req, res) => {
    try {
        const payload = { ...req.body };
        if (payload.PaymentStatus) {
            payload.PaymentStatus = normalizePaymentStatus(payload.PaymentStatus);
        }
        await validateLinks(payload);

        const serviceRecord = new ServiceRecord(payload);
        await serviceRecord.save();

        const detailedServiceRecord = await getServiceRecordWithDetails(serviceRecord._id);
        res.status(201).json({
            message: 'Service Record created successfully!',
            serviceRecord: detailedServiceRecord || serviceRecord
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getServiceRecords = async (req, res) => {
    try {
        const serviceRecords = await ServiceRecord.aggregate(buildServiceRecordDetailsPipeline());
        res.json(serviceRecords);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateServiceRecord = async (req, res) => {
    try {
        const payload = { ...req.body };
        if (payload.PaymentStatus) {
            payload.PaymentStatus = normalizePaymentStatus(payload.PaymentStatus);
        }
        await validateLinks(payload);

        const updatedServiceRecord = await ServiceRecord.findByIdAndUpdate(
            req.params.id,
            payload,
            { new: true, runValidators: true }
        );

        if (!updatedServiceRecord) {
            return res.status(404).json({ error: 'Service Record not found.' });
        }

        const detailedServiceRecord = await getServiceRecordWithDetails(updatedServiceRecord._id);
        res.json({
            message: 'Service Record updated successfully!',
            serviceRecord: detailedServiceRecord || updatedServiceRecord
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.deleteServiceRecord = async (req, res) => {
    try {
        await ServiceRecord.findByIdAndDelete(req.params.id);
        res.json({ message: "Service Record deleted successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
