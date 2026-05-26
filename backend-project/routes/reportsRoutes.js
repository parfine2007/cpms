const express = require('express');
const { getServiceBill, getDailyPayment } = require('../controllers/reportsController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/service-bill', protect, getServiceBill);
router.get('/daily-payment', protect, getDailyPayment);

module.exports = router;
