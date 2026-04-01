import { useState, useEffect } from 'react';
import './AccommodationForm.css';

const CATEGORIES = [
  'Beach',
  'Mountain',
  'City',
  'Countryside',
  'Lake',
  'Ski',
  'Tropical',
  'Desert',
  'Islands',
  'Camping',
];

const AccommodationForm = ({ initialData, onSubmit, buttonText = 'Submit' }) => {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    city: '',
    state: '',
    country: '',
    category: 'Beach',
    image: '',
    images: '',
    pricePerNight: '',
    amenities: '',
    startDate: '',
    endDate: '',
    rating: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        subtitle: initialData.subtitle || '',
        city: initialData.location?.city || initialData.city || '',
        state: initialData.location?.state || initialData.state || '',
        country: initialData.location?.country || initialData.country || '',
        category: initialData.category || 'Beach',
        image: initialData.images?.main || initialData.image || '',
        images: Array.isArray(initialData.images?.additional)
          ? initialData.images.additional.join(', ')
          : Array.isArray(initialData.images)
          ? initialData.images.join(', ')
          : '',
        pricePerNight: initialData.pricePerNight || initialData.price || '',
        amenities: Array.isArray(initialData.amenities)
          ? initialData.amenities.join(', ')
          : initialData.amenities || '',
        startDate: initialData.availability?.startDate
          ? initialData.availability.startDate.substring(0, 10)
          : initialData.startDate
          ? initialData.startDate.substring(0, 10)
          : '',
        endDate: initialData.availability?.endDate
          ? initialData.availability.endDate.substring(0, 10)
          : initialData.endDate
          ? initialData.endDate.substring(0, 10)
          : '',
        rating: initialData.rating || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.country.trim()) newErrors.country = 'Country is required';
    if (!formData.image.trim()) newErrors.image = 'Main image URL is required';
    if (!formData.pricePerNight || Number(formData.pricePerNight) <= 0)
      newErrors.pricePerNight = 'Valid price is required';
    if (
      formData.rating !== '' &&
      (Number(formData.rating) < 0 || Number(formData.rating) > 5)
    )
      newErrors.rating = 'Rating must be between 0 and 5';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      title: formData.title.trim(),
      subtitle: formData.subtitle.trim(),
      location: {
        city: formData.city.trim(),
        state: formData.state.trim(),
        country: formData.country.trim(),
      },
      category: formData.category,
      images: {
        main: formData.image.trim(),
        additional: formData.images
          ? formData.images
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : []
      },
      pricePerNight: Number(formData.pricePerNight),
      amenities: formData.amenities
        ? formData.amenities
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      availability: {
        startDate: formData.startDate || undefined,
        endDate: formData.endDate || undefined,
      },
      rating: formData.rating ? Number(formData.rating) : 0,
    };

    onSubmit(payload);
  };

  return (
    <form className="accommodation-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label" htmlFor="title">
          Title <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          className={`form-input ${errors.title ? 'input-error' : ''}`}
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Cozy Beach House"
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="subtitle">
          Subtitle
        </label>
        <input
          type="text"
          id="subtitle"
          name="subtitle"
          className="form-input"
          value={formData.subtitle}
          onChange={handleChange}
          placeholder="e.g., A beautiful oceanfront retreat"
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          Location <span className="required">*</span>
        </label>
        <div className="form-row form-row-3">
          <div className="form-field">
            <input
              type="text"
              name="city"
              className={`form-input ${errors.city ? 'input-error' : ''}`}
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
            />
            {errors.city && <span className="error-text">{errors.city}</span>}
          </div>
          <div className="form-field">
            <input
              type="text"
              name="state"
              className="form-input"
              value={formData.state}
              onChange={handleChange}
              placeholder="State"
            />
          </div>
          <div className="form-field">
            <input
              type="text"
              name="country"
              className={`form-input ${errors.country ? 'input-error' : ''}`}
              value={formData.country}
              onChange={handleChange}
              placeholder="Country"
            />
            {errors.country && (
              <span className="error-text">{errors.country}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="category">
          Category
        </label>
        <select
          id="category"
          name="category"
          className="form-input form-select"
          value={formData.category}
          onChange={handleChange}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="image">
          Main Image URL <span className="required">*</span>
        </label>
        <input
          type="text"
          id="image"
          name="image"
          className={`form-input ${errors.image ? 'input-error' : ''}`}
          value={formData.image}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
        />
        {errors.image && <span className="error-text">{errors.image}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="images">
          Additional Image URLs
        </label>
        <input
          type="text"
          id="images"
          name="images"
          className="form-input"
          value={formData.images}
          onChange={handleChange}
          placeholder="Comma-separated URLs: url1, url2, url3"
        />
        <span className="form-hint">Separate multiple URLs with commas</span>
      </div>

      <div className="form-row form-row-2">
        <div className="form-group">
          <label className="form-label" htmlFor="pricePerNight">
            Price Per Night ($) <span className="required">*</span>
          </label>
          <input
            type="number"
            id="pricePerNight"
            name="pricePerNight"
            className={`form-input ${errors.pricePerNight ? 'input-error' : ''}`}
            value={formData.pricePerNight}
            onChange={handleChange}
            placeholder="0.00"
            min="0"
            step="0.01"
          />
          {errors.pricePerNight && (
            <span className="error-text">{errors.pricePerNight}</span>
          )}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="rating">
            Rating (0-5)
          </label>
          <input
            type="number"
            id="rating"
            name="rating"
            className={`form-input ${errors.rating ? 'input-error' : ''}`}
            value={formData.rating}
            onChange={handleChange}
            placeholder="4.5"
            min="0"
            max="5"
            step="0.1"
          />
          {errors.rating && (
            <span className="error-text">{errors.rating}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="amenities">
          Amenities
        </label>
        <input
          type="text"
          id="amenities"
          name="amenities"
          className="form-input"
          value={formData.amenities}
          onChange={handleChange}
          placeholder="WiFi, Pool, Kitchen, Parking"
        />
        <span className="form-hint">Separate multiple amenities with commas</span>
      </div>

      <div className="form-group">
        <label className="form-label">Availability</label>
        <div className="form-row form-row-2">
          <div className="form-field">
            <label className="form-sublabel" htmlFor="startDate">
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              className="form-input"
              value={formData.startDate}
              onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label className="form-sublabel" htmlFor="endDate">
              End Date
            </label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              className="form-input"
              value={formData.endDate}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="form-submit-btn">
          {buttonText}
        </button>
      </div>
    </form>
  );
};

export default AccommodationForm;
