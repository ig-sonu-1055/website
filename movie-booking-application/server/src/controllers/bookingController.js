const Booking = require('../models/Booking');
const Show = require('../models/Show');

exports.createBooking = async (req, res, next) => {
  try {
    const { showId, seats, totalPrice } = req.body;
    if (!showId || !seats || !totalPrice) {
      return res.status(400).json({ success: false, message: 'Missing booking details' });
    }
    const show = await Show.findById(showId);
    if (!show || !show.isActive) {
      return res.status(404).json({ success: false, message: 'Show not found or inactive' });
    }
    if (show.availableSeats < seats.length) {
      return res.status(400).json({ success: false, message: 'Not enough seats available' });
    }
    show.availableSeats -= seats.length;
    await show.save();
    const booking = await Booking.create({ userId: req.user._id, showId, seats, totalPrice });
    res.status(201).json({ success: true, message: 'Booking successful', data: booking });
  } catch (err) {
    next(err);
  }
};

exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).populate({ path: 'showId', populate: ['movieId', 'theatreId'] });
    res.json({ success: true, data: bookings });
  } catch (err) {
    next(err);
  }
};

exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find().populate({ path: 'showId', populate: ['movieId', 'theatreId'] }).populate('userId');
    res.json({ success: true, data: bookings });
  } catch (err) {
    next(err);
  }
};

exports.updateBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (req.body.status === 'cancelled' && booking.status !== 'cancelled') {
      booking.status = 'cancelled';
      // Optionally, restore seats to show
      const show = await Show.findById(booking.showId);
      if (show) {
        show.availableSeats += booking.seats.length;
        await show.save();
      }
    }
    await booking.save();
    res.json({ success: true, message: 'Booking updated', data: booking });
  } catch (err) {
    next(err);
  }
};
