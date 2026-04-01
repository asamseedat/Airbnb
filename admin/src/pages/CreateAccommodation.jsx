import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import AccommodationForm from '../components/AccommodationForm';
import api from '../services/api';
import './CreateAccommodation.css';

const CreateAccommodation = () => {
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    setMessage({ type: '', text: '' });
    setIsSubmitting(true);

    try {
      await api.post('/accommodations', data);
      setMessage({ type: 'success', text: 'Listing created successfully! Redirecting...' });
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to create listing. Please try again.';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-page">
      <Header />

      <div className="create-content">
        <div className="create-container">
          <div className="create-header">
            <h1 className="create-title">Create New Listing</h1>
            <p className="create-subtitle">
              Fill in the details below to add a new accommodation listing.
            </p>
          </div>

          {message.text && (
            <div className={`create-message create-message-${message.type}`}>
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

          <div className="create-form-card">
            <AccommodationForm
              onSubmit={handleSubmit}
              buttonText={isSubmitting ? 'Creating...' : 'Create Listing'}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccommodation;
