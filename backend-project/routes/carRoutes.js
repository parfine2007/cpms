const express = require('express');
const { addCar, getCars } = require('../controllers/carController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getCars);
router.post('/', protect, addCar); // Protected so only logged-in users can add cars

module.exports = router;
