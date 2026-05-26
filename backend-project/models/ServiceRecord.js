const mongoose = require('mongoose');

const serviceRecordSchema = new mongoose.Schema({
    PlateNumber: { type: String, ref: 'Car', required: true }, // FK to Car by PlateNumber
    ServiceCode: { type: String, ref: 'Service', required: true }, // FK to Service by ServiceCode
    ServiceDate: { type: Date, required: true, default: Date.now },
    AmountPaid: { type: Number, required: true },
    PaymentDate: { type: Date },
    PaymentStatus: {
        type: String,
        enum: ['Not Paid', 'Partially Paid', 'Full Paid', 'Pending', 'Paid'],
        default: 'Not Paid'
    }
});

module.exports = mongoose.model('ServiceRecord', serviceRecordSchema);
