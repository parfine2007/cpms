const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
    PlateNumber: { type: String, required: true, unique: true }, // Serves as Primary Key
    Type: { type: String, required: true },
    Model: { type: String, required: true },
    ManufacturingYear: { type: Number, required: true },
    DriverName: { type: String },
    DriverPhone: {
        type: String,
        required: true,
        validate: {
            validator: (value) => /^07(3|8|9)\d{7}$/.test(value),
            message: 'Driver phone must be a valid Rwanda MTN/Airtel number (073, 078, or 079).'
        }
    },
    MechanicName: { type: String, required: true }
});

module.exports = mongoose.model('Car', carSchema);
