const Reservation = require('../models/Reservation');

exports.getUserReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user.id })
      .populate('accommodation')
      .sort({ checkIn: -1 });
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { accommodation, checkIn, checkOut, guests, totalPrice, payment } = req.body;

    if (!accommodation || !checkIn || !checkOut || !guests || !totalPrice || !payment) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    if (!payment.cardNumber || !payment.expiryDate || !payment.cvv) {
      return res.status(400).json({ error: 'Payment details (cardNumber, expiryDate, cvv) are required.' });
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      return res.status(400).json({ error: 'Check-out must be after check-in.' });
    }

    const reservation = await Reservation.create({
      accommodation, checkIn, checkOut, guests, totalPrice, payment,
      user: req.user.id
    });

    res.status(201).json(reservation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.cancel = async (req, res) => {
  try {
    const reservation = await Reservation.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found.' });
    }
    res.json({ message: 'Reservation cancelled successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
