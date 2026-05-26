const express = require('express');
const { addPayment } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, addPayment);

module.exports = router;
