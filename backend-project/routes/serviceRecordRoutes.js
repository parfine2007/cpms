const express = require('express');
const { addServiceRecord, getServiceRecords, updateServiceRecord, deleteServiceRecord } = require('../controllers/serviceRecordController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, addServiceRecord);
router.get('/', protect, getServiceRecords);
router.put('/:id', protect, updateServiceRecord);
router.delete('/:id', protect, deleteServiceRecord);

module.exports = router;
