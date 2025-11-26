const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getAllBookings, updateBooking } = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.post('/', authMiddleware, createBooking);
router.get('/me', authMiddleware, getMyBookings);
router.get('/', authMiddleware, adminMiddleware, getAllBookings);
router.put('/:id', authMiddleware, updateBooking);

module.exports = router;
