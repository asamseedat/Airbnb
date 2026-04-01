const Accommodation = require('../models/Accommodation');

exports.getAll = async (req, res) => {
  try {
    const accommodations = await Accommodation.find().populate('host', 'firstName lastName email');
    res.json(accommodations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const accommodation = await Accommodation.findById(req.params.id).populate('host', 'firstName lastName email');
    if (!accommodation) {
      return res.status(404).json({ error: 'Accommodation not found.' });
    }
    res.json(accommodation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { title, subtitle, location, category, images, pricePerNight, amenities, availability, rating } = req.body;

    if (!title || !location || !category || !images?.main || !pricePerNight || !availability) {
      return res.status(400).json({ error: 'Required fields: title, location, category, images.main, pricePerNight, availability.' });
    }

    const accommodation = await Accommodation.create({
      title, subtitle, location, category, images, pricePerNight, amenities, availability, rating,
      host: req.user.id
    });

    res.status(201).json(accommodation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const accommodation = await Accommodation.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!accommodation) {
      return res.status(404).json({ error: 'Accommodation not found.' });
    }
    res.json(accommodation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const accommodation = await Accommodation.findByIdAndDelete(req.params.id);
    if (!accommodation) {
      return res.status(404).json({ error: 'Accommodation not found.' });
    }
    res.json({ message: 'Accommodation deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.filter = async (req, res) => {
  try {
    const { location, city, state, country, amenities, minPrice, maxPrice, startDate, endDate, category } = req.query;
    const query = {};

    if (location) {
      query.$or = [
        { 'location.city': new RegExp(location, 'i') },
        { 'location.state': new RegExp(location, 'i') },
        { 'location.country': new RegExp(location, 'i') }
      ];
    }
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (state) query['location.state'] = new RegExp(state, 'i');
    if (country) query['location.country'] = new RegExp(country, 'i');
    if (category) query.category = new RegExp(category, 'i');

    if (amenities) {
      const list = amenities.split(',');
      query.amenities = { $all: list };
    }

    if (minPrice || maxPrice) {
      query.pricePerNight = {};
      if (minPrice) query.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) query.pricePerNight.$lte = Number(maxPrice);
    }

    if (startDate || endDate) {
      if (startDate) query['availability.startDate'] = { $lte: new Date(startDate) };
      if (endDate) query['availability.endDate'] = { $gte: new Date(endDate) };
    }

    const accommodations = await Accommodation.find(query).populate('host', 'firstName lastName email');
    res.json(accommodations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
