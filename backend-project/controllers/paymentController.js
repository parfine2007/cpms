const Payment = require('../models/Payment');
const ServiceRecord = require('../models/ServiceRecord');

exports.addPayment = async (req, res) => {
    try {
        const allowedStatuses = ['Not Paid', 'Partially Paid', 'Full Paid'];
        let paymentStatus = req.body.PaymentStatus || 'Full Paid';

        if (paymentStatus === 'Paid') paymentStatus = 'Full Paid';
        if (paymentStatus === 'Pending') paymentStatus = 'Not Paid';

        if (!allowedStatuses.includes(paymentStatus)) {
            return res.status(400).json({ error: 'Invalid payment status.' });
        }

        const serviceRecord = await ServiceRecord.findById(req.body.RecordID);
        if (!serviceRecord) {
            return res.status(404).json({ error: 'Selected service record was not found.' });
        }

        const newPayment = new Payment({ ...req.body, PaymentStatus: paymentStatus });
        await newPayment.save();
        
        // Keep ServiceRecord in sync with payment details.
        await ServiceRecord.findByIdAndUpdate(req.body.RecordID, { 
            PaymentStatus: paymentStatus,
            PaymentDate: req.body.PaymentDate || Date.now() 
        });
        
        res.status(201).json({ message: "Payment recorded successfully!", payment: newPayment });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};
