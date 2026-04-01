import { useState, useEffect } from 'react';
import Header from '../components/Header';
import AdminFooter from '../components/AdminFooter';
import api from '../services/api';
import './Reservations.css';

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelId, setCancelId] = useState(null);

  const fetchReservations = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/reservations');
      const data = response.data;
      setReservations(
        Array.isArray(data) ? data : data.reservations || data.data || []
      );
    } catch (err) {
      setError('Failed to load reservations. Please try again.');
      console.error('Error fetching reservations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleCancel = async (id) => {
    try {
      await api.delete(`/reservations/${id}`);
      setReservations((prev) => prev.filter((res) => res._id !== id));
      setCancelId(null);
    } catch (err) {
      setError('Failed to cancel reservation. Please try again.');
      console.error('Error cancelling reservation:', err);
      setCancelId(null);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getAccommodationTitle = (reservation) => {
    if (reservation.accommodation?.title) return reservation.accommodation.title;
    if (reservation.accommodationTitle) return reservation.accommodationTitle;
    if (typeof reservation.accommodation === 'string') return reservation.accommodation;
    return 'Unknown Accommodation';
  };

  const getBookedBy = (reservation) => {
    if (reservation.user?.firstName) {
      return `${reservation.user.firstName} ${reservation.user.lastName || ''}`.trim();
    }
    if (reservation.user?.name) return reservation.user.name;
    if (reservation.userName) return reservation.userName;
    if (reservation.guestName) return reservation.guestName;
    return 'Guest';
  };

  return (
    <div className="reservations-page">
      <Header />

      <div className="reservations-content">
        <div className="reservations-container">
          <h1 className="reservations-title">My Reservations</h1>

          {error && (
            <div className="reservations-error">
              {error}
              <button
                className="reservations-error-dismiss"
                onClick={() => setError('')}
              >
                Dismiss
              </button>
            </div>
          )}

          {loading && (
            <div className="reservations-loading">
              <div className="reservations-spinner"></div>
              <p>Loading reservations...</p>
            </div>
          )}

          {!loading && !error && reservations.length === 0 && (
            <div className="reservations-empty">
              <h3>No reservations yet</h3>
              <p>You haven't received any reservations.</p>
            </div>
          )}

          {!loading && reservations.length > 0 && (
            <div className="reservations-table-wrapper">
              <table className="reservations-table">
                <thead>
                  <tr>
                    <th>Booked by</th>
                    <th>Property</th>
                    <th>Checkin</th>
                    <th>Checkout</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((reservation) => (
                    <tr key={reservation._id}>
                      <td>{getBookedBy(reservation)}</td>
                      <td>{getAccommodationTitle(reservation)}</td>
                      <td>{formatDate(reservation.checkIn || reservation.checkInDate || reservation.startDate)}</td>
                      <td>{formatDate(reservation.checkOut || reservation.checkOutDate || reservation.endDate)}</td>
                      <td>
                        <button
                          className="reservations-delete-btn"
                          onClick={() => setCancelId(reservation._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <AdminFooter />

      {cancelId && (
        <div className="modal-overlay-res" onClick={() => setCancelId(null)}>
          <div className="modal-card-res" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon-res">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FF385C" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h3 className="modal-title-res">Delete Reservation</h3>
            <p className="modal-text-res">
              Are you sure you want to delete this reservation? This action cannot be undone.
            </p>
            <div className="modal-actions-res">
              <button
                className="modal-btn-res modal-btn-keep"
                onClick={() => setCancelId(null)}
              >
                Cancel
              </button>
              <button
                className="modal-btn-res modal-btn-cancel-confirm"
                onClick={() => handleCancel(cancelId)}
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

export default Reservations;
