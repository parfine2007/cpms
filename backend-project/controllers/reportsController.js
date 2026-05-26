const ServiceRecord = require('../models/ServiceRecord');

const baseReportAggregation = [
    {
        $lookup: {
            from: "cars",
            localField: "PlateNumber",
            foreignField: "PlateNumber",
            as: "carDetails"
        }
    },
    { $unwind: { path: "$carDetails", preserveNullAndEmptyArrays: true } },
    {
        $lookup: {
            from: "services",
            localField: "ServiceCode",
            foreignField: "ServiceCode",
            as: "serviceDetails"
        }
    },
    { $unwind: { path: "$serviceDetails", preserveNullAndEmptyArrays: true } },
    {
        $lookup: {
            from: "payments",
            localField: "_id",
            foreignField: "RecordID",
            as: "paymentDetails"
        }
    },
    {
        $addFields: {
            latestPayment: { $arrayElemAt: ["$paymentDetails", -1] }
        }
    },
    { $sort: { ServiceDate: -1, _id: -1 } }
];

exports.getServiceBill = async (req, res) => {
    try {
        const bills = await ServiceRecord.aggregate(baseReportAggregation);
        
        res.json(bills);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getDailyPayment = async (req, res) => {
    try {
        const payments = await ServiceRecord.aggregate([
            {
                $match: {
                    PaymentStatus: { $in: ['Full Paid', 'Partially Paid', 'Paid'] }
                }
            },
            ...baseReportAggregation
        ]);
        res.json(payments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
