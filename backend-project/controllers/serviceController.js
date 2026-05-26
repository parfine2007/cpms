const Service = require('../models/Service');

exports.addService = async (req, res) => {
    try {
        const newService = new Service(req.body);
        await newService.save();
        res.status(201).json({ message: "Service added successfully!", service: newService });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getServices = async (req, res) => {
    try {
        const services = await Service.find().sort({ ServiceCode: 1 });
        res.json(services);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
