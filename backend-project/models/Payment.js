const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    RecordID: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceRecord', required: true }, // FK
    PaymentDate: { type: Date, required: true, default: Date.now },
    ReceivedBy: { type: String, required: true }, // Name of the cashier/admin
    PaymentStatus: {
        type: String,
        enum: ['Not Paid', 'Partially Paid', 'Full Paid'],
        default: 'Full Paid'
    }
});

module.exports = mongoose.model('Payment', paymentSchema);
