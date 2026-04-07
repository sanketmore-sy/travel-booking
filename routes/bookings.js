const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Tour = require('../models/Tour');

const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    req.session.returnTo = req.originalUrl;
    return res.redirect('/auth/login');
  }
  next();
};

router.get('/', requireAuth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.session.userId })
      .populate('tour', 'name destination image price duration')
      .sort({ createdAt: -1 });
    res.render('my-bookings', { title: 'My Bookings', bookings });
  } catch (e) {
    res.render('error', { title: 'Error', message: 'Could not load bookings.' });
  }
});

router.get('/new/:tourId', requireAuth, async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.tourId);
    if (!tour) return res.status(404).render('error', { title: '404', message: 'Tour not found.' });
    res.render('booking-form', { title: `Book: ${tour.name}`, tour, error: null });
  } catch (e) {
    res.render('error', { title: 'Error', message: 'Could not load booking form.' });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { tourId, bookingDate, numberOfPersons, travelerName, travelerEmail, travelerPhone, travelerAddress, paymentMethod, specialRequests } = req.body;
    const tour = await Tour.findById(tourId);
    if (!tour) return res.status(404).render('error', { title: '404', message: 'Tour not found.' });
    const totalPrice = tour.price * Number(numberOfPersons);
    const booking = await Booking.create({
      user: req.session.userId, tour: tourId,
      bookingDate: new Date(bookingDate),
      numberOfPersons: Number(numberOfPersons), totalPrice,
      travelerDetails: { name: travelerName, email: travelerEmail, phone: travelerPhone, address: travelerAddress },
      paymentMethod, specialRequests
    });
    res.redirect(`/bookings/${booking._id}?success=true`);
  } catch (e) {
    const tour = await Tour.findById(req.body.tourId);
    res.render('booking-form', { title: 'Book Tour', tour, error: 'Booking failed. Try again.' });
  }
});

router.get('/:id', requireAuth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('tour').populate('user', 'name email');
    if (!booking) return res.status(404).render('error', { title: '404', message: 'Booking not found.' });
    if (booking.user._id.toString() !== req.session.userId.toString())
      return res.status(403).render('error', { title: 'Forbidden', message: 'Access denied.' });
    res.render('booking-detail', { title: `Booking ${booking.bookingId}`, booking, success: req.query.success });
  } catch (e) {
    res.render('error', { title: 'Error', message: 'Could not load booking.' });
  }
});

router.post('/:id/cancel', requireAuth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking || booking.user.toString() !== req.session.userId.toString())
      return res.status(403).render('error', { title: 'Forbidden', message: 'Access denied.' });
    booking.bookingStatus = 'Cancelled';
    await booking.save();
    res.redirect('/bookings');
  } catch (e) {
    res.render('error', { title: 'Error', message: 'Could not cancel booking.' });
  }
});

module.exports = router;