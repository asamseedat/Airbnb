const mongoose = require('mongoose');

const accommodationSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subtitle: { type: String, trim: true },
  location: {
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true }
  },
  category: { type: String, required: true },
  images: {
    main: { type: String, required: true },
    additional: [String]
  },
  pricePerNight: { type: Number, required: true },
  amenities: [String],
  availability: {
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true }
  },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  host: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Accommodation', accommodationSchema);
