import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import AccommodationForm from '../components/AccommodationForm';
import api from '../services/api';
import './UpdateAccommodation.css';

const UpdateAccommodation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [accommodation, setAccommodation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState('');

  useEffect(() => {
    const fetchAccommodation = async () => {
      setLoading(true);
      setFetchError('');
      try {
        const response = await api.get(`/accommodations/${id}`);
        setAccommodation(response.data);
      } catch (err) {
        console.error('Error fetching accommodation:', err);
        setFetchError('Failed to load accommodation details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchAccommodation();
    }
  }, [id]);

  const handleSubmit = async (data) => {
    setMessage({ type: '', text: '' });
    setIsSubmitting(true);

    try {
      await api.put(`/accommodations/${id}`, data);
      setMessage({
        type: 'success',
        text: 'Listing updated successfully! Redirecting...',
      });
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to update listing. Please try again.';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="update-page">
      <Header />

      <div className="update-content">
        <div className="update-container">
          <div className="update-header">
            <h1 className="update-title">Edit Listing</h1>
            <p className="update-subtitle">
              Update the details for your accommodation.
            </p>
          </div>

          {loading && (
            <div className="update-loading">
              <div className="loading-spinner-update"></div>
              <p>Loading listing details...</p>
            </div>
          )}

          {fetchError && (
            <div className="update-error-card">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
              <p>{fetchError}</p>
              <button
                className="update-retry-btn"
                onClick={() => window.location.reload()}
              >
                Retry
              </button>
            </div>
          )}

          {message.text && (
            <div className={`update-message update-message-${message.type}`}>
              {message.type === 'success' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
              )}
              {message.text}
            </div>
          )}

          {!loading && !fetchError && accommodation && (
            <div className="update-form-card">
              <AccommodationForm
                initialData={accommodation}
                onSubmit={handleSubmit}
                buttonText={isSubmitting ? 'Updating...' : 'Update Listing'}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpdateAccommodation;
