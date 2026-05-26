const Car = require('../models/Car');

exports.addCar = async (req, res) => {
    try {
        if (!/^07(3|8|9)\d{7}$/.test(req.body.DriverPhone || '')) {
            return res.status(400).json({
                error: 'Invalid Rwanda phone number. Use 10 digits starting with 073, 078, or 079.'
            });
        }

        const newCar = new Car(req.body);
        await newCar.save();
        res.status(201).json({ message: "Car registered successfully!", car: newCar });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getCars = async (req, res) => {
    try {
        const cars = await Car.find().sort({ PlateNumber: 1 });
        res.json(cars);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
