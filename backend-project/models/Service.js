const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    ServiceCode: { type: String, required: true, unique: true }, // Serves as Primary Key
    ServiceName: { type: String, required: true },
    ServicePrice: { type: Number, required: true },
    ServiceDescription: { type: String, required: true }
});

module.exports = mongoose.model('Service', serviceSchema);
