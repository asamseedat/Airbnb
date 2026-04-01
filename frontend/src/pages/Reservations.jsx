import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Reservations.css';

export default function Reservations() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate('/login', { state: { from: '/reservations' } });
      return;
    }
    fetchReservations();
  }, [token]);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/reservations');
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.reservations || response.data.data || [];
      setReservations(data);
    } catch (err) {
      console.error('Failed to fetch reservations:', err);
      setError('Failed to load your reservations.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (reservationId) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) {
      return;
    }

    setCancellingId(reservationId);
    try {
      await api.delete(`/reservations/${reservationId}`);
      setReservations((prev) => prev.filter((r) => (r._id || r.id) !== reservationId));
    } catch (err) {
      try {
        await api.patch(`/reservations/${reservationId}`, { status: 'cancelled' });
        setReservations((prev) =>
          prev.map((r) =>
            (r._id || r.id) === reservationId ? { ...r, status: 'cancelled' } : r
          )
        );
      } catch {
        alert('Failed to cancel reservation. Please try again.');
      }
    } finally {
      setCancellingId(null);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      case 'completed':
        return 'status-completed';
      default:
        return 'status-pending';
    }
  };

  return (
    <div className="reservations-page">
      <Header />
      <main className="reservations-main">
        <h1 className="reservations-title">Your reservations</h1>

        {loading ? (
          <div className="reservations-loading">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="reservation-skeleton">
                <div className="res-skeleton-image" />
                <div className="res-skeleton-info">
                  <div className="skeleton-text skeleton-text-lg" />
                  <div className="skeleton-text skeleton-text-md" />
                  <div className="skeleton-text skeleton-text-sm" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="reservations-error">
            <p>{error}</p>
            <button className="retry-btn" onClick={fetchReservations}>
              Try again
            </button>
          </div>
        ) : reservations.length === 0 ? (
          <div className="reservations-empty">
            <div className="empty-icon">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                <path d="M24 2H8a2 2 0 00-2 2v24a2 2 0 002 2h16a2 2 0 002-2V4a2 2 0 00-2-2zM8 4h16v24H8zm4 6h8v2h-8zm0 6h8v2h-8zm0 6h5v2h-5z" fill="currentColor"/>
              </svg>
            </div>
            <h2>No reservations yet</h2>
            <p>When you book a trip, your reservation details will appear here.</p>
            <Link to="/" className="browse-button">
              Start browsing
            </Link>
          </div>
        ) : (
          <div className="reservations-list">
            {reservations.map((reservation) => {
              const resId = reservation._id || reservation.id;
              const acc = reservation.accommodation || reservation.accommodationId || {};
              const accName = typeof acc === 'object'
                ? (acc.title || acc.name || 'Accommodation')
                : 'Accommodation';
              const accImage = typeof acc === 'object'
                ? (acc.images?.main || acc.image || 'https://placehold.co/300x200/f7f7f7/484848?text=No+Image')
                : 'https://placehold.co/300x200/f7f7f7/484848?text=No+Image';
              const accId = typeof acc === 'object' ? (acc._id || acc.id) : acc;
              const isCancelled = reservation.status?.toLowerCase() === 'cancelled';

              return (
                <div key={resId} className={`reservation-card ${isCancelled ? 'reservation-cancelled' : ''}`}>
                  <div
                    className="reservation-image-wrapper"
                    onClick={() => accId && navigate(`/accommodation/${accId}`)}
                    style={{ cursor: accId ? 'pointer' : 'default' }}
                  >
                    <img
                      src={accImage}
                      alt={accName}
                      className="reservation-image"
                      onError={(e) => {
                        e.target.src = 'https://placehold.co/300x200/f7f7f7/484848?text=No+Image';
                      }}
                    />
                  </div>
                  <div className="reservation-info">
                    <div className="reservation-info-top">
                      <h3 className="reservation-name">{accName}</h3>
                      <span className={`reservation-status ${getStatusClass(reservation.status)}`}>
                        {reservation.status || 'Pending'}
                      </span>
                    </div>
                    <div className="reservation-dates-row">
                      <span>{formatDate(reservation.checkIn)}</span>
                      <span className="date-arrow">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </span>
                      <span>{formatDate(reservation.checkOut)}</span>
                    </div>
                    <div className="reservation-meta">
                      {reservation.guests && (
                        <span>{reservation.guests} guest{reservation.guests > 1 ? 's' : ''}</span>
                      )}
                      {reservation.totalPrice && (
                        <span className="reservation-total">Total: ${reservation.totalPrice}</span>
                      )}
                    </div>
                    {!isCancelled && (
                      <button
                        className="cancel-button"
                        onClick={() => handleCancel(resId)}
                        disabled={cancellingId === resId}
                      >
                        {cancellingId === resId ? 'Cancelling...' : 'Cancel reservation'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
