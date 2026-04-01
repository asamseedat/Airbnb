import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import AdminFooter from '../components/AdminFooter';
import api from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [accommodations, setAccommodations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  const fetchAccommodations = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/accommodations');
      const data = response.data;
      setAccommodations(Array.isArray(data) ? data : data.accommodations || data.data || []);
    } catch (err) {
      setError('Failed to load accommodations. Please try again.');
      console.error('Error fetching accommodations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccommodations();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/accommodations/${id}`);
      setAccommodations((prev) => prev.filter((acc) => acc._id !== id));
      setDeleteId(null);
    } catch (err) {
      setError('Failed to delete accommodation. Please try again.');
      console.error('Error deleting accommodation:', err);
      setDeleteId(null);
    }
  };

  const getDetails = (acc) => {
    const parts = [];
    if (acc.guests || acc.maxGuests) parts.push(`${acc.guests || acc.maxGuests} guests`);
    if (acc.type || acc.propertyType) parts.push(acc.type || acc.propertyType);
    if (acc.bedrooms || acc.beds) parts.push(`${acc.bedrooms || acc.beds} beds`);
    if (acc.bathrooms || acc.bath) parts.push(`${acc.bathrooms || acc.bath} bath`);
    return parts.join(' \u00B7 ') || 'Entire Home';
  };

  const getAmenities = (acc) => {
    if (acc.amenities && Array.isArray(acc.amenities)) {
      return acc.amenities.slice(0, 3).join(' \u00B7 ');
    }
    return 'Wifi \u00B7 Kitchen \u00B7 Free Parking';
  };

  return (
    <div className="dashboard-page">
      <Header />

      <div className="dashboard-content">
        <div className="dashboard-container">
          <h1 className="dashboard-title">My Hotel List</h1>

          {error && (
            <div className="dashboard-error">
              {error}
              <button className="dashboard-error-dismiss" onClick={() => setError('')}>
                Dismiss
              </button>
            </div>
          )}

          {loading && (
            <div className="dashboard-loading">
              <div className="loading-spinner"></div>
              <p>Loading accommodations...</p>
            </div>
          )}

          {!loading && !error && accommodations.length === 0 && (
            <div className="dashboard-empty">
              <h3>No listings yet</h3>
              <p>Create your first accommodation listing to get started.</p>
            </div>
          )}

          {!loading && accommodations.length > 0 && (
            <div className="dashboard-cards">
              {accommodations.map((acc) => (
                <div className="listing-card" key={acc._id}>
                  <div className="listing-card-image">
                    <img
                      src={acc.images?.main || acc.image || 'https://via.placeholder.com/320x240?text=No+Image'}
                      alt={acc.title}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/320x240?text=No+Image';
                      }}
                    />
                    <button className="listing-card-heart" aria-label="Save">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>
                  <div className="listing-card-info">
                    <span className="listing-card-category">
                      {acc.category || acc.subtitle || '3 Room Bedroom'}
                    </span>
                    <h3 className="listing-card-title">{acc.title}</h3>
                    <p className="listing-card-details">{getDetails(acc)}</p>
                    <p className="listing-card-amenities">{getAmenities(acc)}</p>
                    <div className="listing-card-rating">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="#FF385C" stroke="none">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      <span className="listing-card-rating-value">
                        {acc.rating ? Number(acc.rating).toFixed(1) : '5.0'}
                      </span>
                      <span className="listing-card-rating-count">
                        ({acc.reviews || acc.reviewCount || 0} reviews)
                      </span>
                    </div>
                  </div>
                  <div className="listing-card-right">
                    <div className="listing-card-price">
                      <span className="listing-card-price-value">
                        ${acc.pricePerNight || acc.price || 0}
                      </span>
                      <span className="listing-card-price-label"> /night</span>
                    </div>
                    <div className="listing-card-actions">
                      <button
                        className="listing-btn listing-btn-update"
                        onClick={() => navigate(`/edit/${acc._id}`)}
                      >
                        Update
                      </button>
                      <button
                        className="listing-btn listing-btn-delete"
                        onClick={() => setDeleteId(acc._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AdminFooter />

      {deleteId && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FF385C" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h3 className="modal-title">Delete Listing</h3>
            <p className="modal-text">
              Are you sure you want to delete this listing? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="modal-btn modal-btn-cancel"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
              <button
                className="modal-btn modal-btn-delete"
                onClick={() => handleDelete(deleteId)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
