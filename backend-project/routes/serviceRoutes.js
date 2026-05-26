const express = require('express');
const { addService, getServices } = require('../controllers/serviceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getServices);
router.post('/', protect, addService);

module.exports = router;
