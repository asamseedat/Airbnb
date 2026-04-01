import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './AccommodationDetails.css';

const AMENITY_ICONS = {
  'Garden view': (
    <svg viewBox="0 0 32 32"><path d="M16 2C9.373 2 4 7.373 4 14c0 6.627 5.373 12 12 12s12-5.373 12-12S22.627 2 16 2zm0 2c1.46 0 2.844.32 4.094.878L16 8.972l-4.094-4.094A9.953 9.953 0 0116 4zM6 14c0-3.534 1.835-6.636 4.607-8.393L16 11.001l5.393-5.394C24.165 7.364 26 10.466 26 14c0 5.523-4.477 10-10 10S6 19.523 6 14z" fill="currentColor"/></svg>
  ),
  'Kitchen': (
    <svg viewBox="0 0 32 32"><path d="M26 1a5 5 0 015 5c0 6-4.926 11-11 11h-2v13H2V1h24zm-8 2H4v26h8V15h8c4.97 0 9-4.03 9-9a3 3 0 00-3-3h-8z" fill="currentColor"/></svg>
  ),
  'Wifi': (
    <svg viewBox="0 0 32 32"><path d="M16 20.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm0 2a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM16 15a9 9 0 017.348 3.795l-1.638 1.156A7 7 0 0016 17a7 7 0 00-5.71 2.951l-1.638-1.156A9 9 0 0116 15zm0-6c5.094 0 9.733 2.394 12.702 6.14l-1.63 1.163C24.44 12.758 20.416 11 16 11S7.56 12.758 4.928 16.303l-1.63-1.164C6.267 11.394 10.906 9 16 9zm0-6c6.746 0 12.885 3.122 16.885 8.06l-1.62 1.174C28.036 7.78 22.273 5 16 5S3.964 7.78.735 12.234L-.885 11.06C3.115 6.122 9.254 3 16 3z" fill="currentColor"/></svg>
  ),
  'Pets allowed': (
    <svg viewBox="0 0 32 32"><path d="M13.7 13.93A4 4 0 0116 13a4 4 0 012.3.93l4.37 3.3a5.59 5.59 0 011.33 7.03l-.16.26a6.42 6.42 0 01-5.5 3.1h-4.68a6.42 6.42 0 01-5.5-3.1l-.16-.26a5.59 5.59 0 011.33-7.03zM19.5 2a2.5 2.5 0 110 5 2.5 2.5 0 010-5zm-7 0a2.5 2.5 0 110 5 2.5 2.5 0 010-5zm11 4a2.5 2.5 0 110 5 2.5 2.5 0 010-5zm-15 0a2.5 2.5 0 110 5 2.5 2.5 0 010-5z" fill="currentColor"/></svg>
  ),
  'Free washer': (
    <svg viewBox="0 0 32 32"><path d="M26 2a2 2 0 012 2v24a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2h20zm0 2H6v24h20V4zm-4 2a1 1 0 110 2 1 1 0 010-2zm-3 0a1 1 0 110 2 1 1 0 010-2zM16 12a7 7 0 110 14 7 7 0 010-14zm0 2a5 5 0 100 10 5 5 0 000-10z" fill="currentColor"/></svg>
  ),
  'Pool': (
    <svg viewBox="0 0 32 32"><path d="M16 4a3 3 0 013 3v5.1a5 5 0 013.68 7.31A4 4 0 0027 23v2h-2v-2a2 2 0 00-2.76-1.85A5 5 0 0113 18V7a3 3 0 013-3zm0 2a1 1 0 00-1 1v11a3 3 0 106 0V7a1 1 0 00-1-1zM4 25c1.4 0 2.3.6 3.1 1.1.7.5 1.3.9 2.4.9s1.7-.4 2.4-.9c.8-.5 1.7-1.1 3.1-1.1s2.3.6 3.1 1.1c.7.5 1.3.9 2.4.9s1.7-.4 2.4-.9c.8-.5 1.7-1.1 3.1-1.1v2c-1.1 0-1.7.4-2.4.9-.8.5-1.7 1.1-3.1 1.1s-2.3-.6-3.1-1.1c-.7-.5-1.3-.9-2.4-.9s-1.7.4-2.4.9c-.8.5-1.7 1.1-3.1 1.1s-2.3-.6-3.1-1.1C5.7 27.4 5.1 27 4 27v-2z" fill="currentColor"/></svg>
  ),
  'Central air conditioning': (
    <svg viewBox="0 0 32 32"><path d="M17 1v4.874l3.394-2.33 1.112 1.62L17 8.464V15h6.536l3.3-4.506 1.62 1.112L26.126 15H31v2h-4.874l2.33 3.394-1.62 1.112L23.536 17H17v6.536l4.506 3.3-1.112 1.62L17 26.126V31h-2v-4.874l-3.394 2.33-1.112-1.62L14.536 23H8.464l-3.3 4.506-1.62-1.112L5.874 23H1v-2h4.874L3.544 17.606l1.62-1.112L8.464 21h6.072v-6.536l-4.506-3.3 1.112-1.62L14.536 12H15V5.874L11.606 3.544l1.62-1.112L15 5.874V1h2z" fill="currentColor"/></svg>
  ),
  'Free parking': (
    <svg viewBox="0 0 32 32"><path d="M26 19a1 1 0 110 2 1 1 0 010-2zM7 19a1 1 0 110 2 1 1 0 010-2zm18.8-6l1.094 3.282A3 3 0 0129 19v4a1 1 0 01-1 1h-2a1 1 0 01-1-1v-1H7v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-4a3 3 0 012.106-2.718L6.2 13H4v-2h3l1.2-3.6A2 2 0 0110.1 6h12.8a2 2 0 011.9 1.4L26 11h1v2h-1.2zM7.2 15H5a1 1 0 00-1 1v1h24v-1a1 1 0 00-1-1h-2.2l-1.5-4.5a1 1 0 00-.95-.5H10.1a1 1 0 00-.95.5L7.2 15z" fill="currentColor"/></svg>
  ),
  'Security cameras': (
    <svg viewBox="0 0 32 32"><path d="M23 3a4 4 0 014 4v18a4 4 0 01-4 4H9a4 4 0 01-4-4V7a4 4 0 014-4h14zm0 2H9a2 2 0 00-2 2v18a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2zm-7 3a6 6 0 110 12 6 6 0 010-12zm0 2a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4z" fill="currentColor"/></svg>
  ),
  'Bicycles': (
    <svg viewBox="0 0 32 32"><path d="M22 14a6 6 0 110 12 6 6 0 010-12zm-12 0a6 6 0 110 12 6 6 0 010-12zm12 2a4 4 0 100 8 4 4 0 000-8zm-12 0a4 4 0 100 8 4 4 0 000-8zm9-10l2 6h-4l-4-6h-1l2 6h-6l-1.5 3-1.8-.9L12.5 12H10l-2-2h5l-1.25-2H9V6h4l2 3h3l-1-3h2z" fill="currentColor"/></svg>
  ),
  'Refrigerator': (
    <svg viewBox="0 0 32 32"><path d="M24 2a2 2 0 012 2v24a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2h16zm0 16H8v10h16V18zm0-14H8v12h16V4zm-4 2v4h-2V6h2zm0 14v4h-2v-4h2z" fill="currentColor"/></svg>
  ),
};

const DEFAULT_AMENITY_ICON = (
  <svg viewBox="0 0 32 32"><path d="M16 1a15 15 0 110 30 15 15 0 010-30zm-3.5 21.5l11-11-1.41-1.42L13.5 18.67l-3.59-3.58L8.5 16.5l5 5z" fill="currentColor"/></svg>
);

const STAR_SVG = (
  <svg viewBox="0 0 32 32"><path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 00-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 001.483 1.061L16 25.951l8.625 4.997a1 1 0 001.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 00-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 00-1.814 0z" fill="currentColor"/></svg>
);

const RATING_CATEGORIES = ['Cleanliness', 'Communication', 'Check-in', 'Accuracy', 'Location', 'Value'];

function getAmenityIcon(name) {
  const key = Object.keys(AMENITY_ICONS).find(k => name.toLowerCase().includes(k.toLowerCase()));
  return key ? AMENITY_ICONS[key] : DEFAULT_AMENITY_ICON;
}

export default function AccommodationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [accommodation, setAccommodation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [reserving, setReserving] = useState(false);
  const [reserveError, setReserveError] = useState('');
  const [reserveSuccess, setReserveSuccess] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/accommodations/${id}`);
        setAccommodation(res.data);
      } catch {
        setError('Failed to load accommodation details.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
    window.scrollTo(0, 0);
  }, [id]);

  const nights = (() => {
    if (!checkIn || !checkOut) return 0;
    const diff = Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000);
    return diff > 0 ? diff : 0;
  })();

  const price = accommodation?.pricePerNight || 0;
  const subtotal = nights * price;
  const weeklyDiscount = nights >= 7 ? Math.round(subtotal * 0.12) : 0;
  const cleaningFee = nights > 0 ? Math.round(price * 0.15) : 0;
  const serviceFee = nights > 0 ? Math.round(subtotal * 0.12) : 0;
  const occupancyTaxes = nights > 0 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal - weeklyDiscount + cleaningFee + serviceFee + occupancyTaxes;

  const handleReserve = async () => {
    if (!token) { navigate('/login'); return; }
    if (!checkIn || !checkOut) { setReserveError('Please select check-in and check-out dates.'); return; }
    if (nights <= 0) { setReserveError('Check-out must be after check-in.'); return; }

    if (!showPayment) {
      setShowPayment(true);
      setReserveError('');
      return;
    }

    if (!cardNumber || !expiryDate || !cvv) {
      setReserveError('Please fill in all payment details.');
      return;
    }

    setReserving(true);
    setReserveError('');
    try {
      await api.post('/reservations', {
        accommodation: id, checkIn, checkOut, guests, totalPrice: total,
        payment: { cardNumber, expiryDate, cvv }
      });
      setReserveSuccess(true);
      setTimeout(() => navigate('/reservations'), 1500);
    } catch (err) {
      setReserveError(err.response?.data?.error || 'Failed to make reservation.');
    } finally {
      setReserving(false);
    }
  };

  const imgData = accommodation?.images || {};
  const mainImage = imgData.main || 'https://placehold.co/800x500/f7f7f7/484848?text=No+Image';
  const thumbs = imgData.additional || [];
  const amenities = accommodation?.amenities || [];
  const hostName = accommodation?.host?.firstName || 'Host';
  const hostLast = accommodation?.host?.lastName || '';
  const rating = accommodation?.rating;
  const reviewCount = accommodation?.reviews?.length || 0;
  const city = accommodation?.location?.city || '';
  const state = accommodation?.location?.state || '';
  const country = accommodation?.location?.country || '';
  const locationStr = [city, state, country].filter(Boolean).join(', ');

  if (loading) {
    return (
      <div className="ad-page">
        <Header />
        <main className="ad-main">
          <div className="ad-skeleton-title" />
          <div className="ad-skeleton-subtitle" />
          <div className="ad-gallery-skeleton">
            <div className="ad-skel-main" />
            <div className="ad-skel-thumb" />
            <div className="ad-skel-thumb" />
            <div className="ad-skel-thumb" />
            <div className="ad-skel-thumb" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !accommodation) {
    return (
      <div className="ad-page">
        <Header />
        <main className="ad-main">
          <div className="ad-error">
            <h2>Something went wrong</h2>
            <p>{error || 'Accommodation not found.'}</p>
            <button onClick={() => navigate('/')}>Back to Home</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="ad-page">
      <Header />
      <main className="ad-main">

        <section className="ad-title-section">
          <h1>{accommodation.title}</h1>
          <div className="ad-title-row">
            <div className="ad-title-meta">
              {rating > 0 && (
                <span className="ad-rating">
                  {STAR_SVG}
                  {rating.toFixed(1)}
                </span>
              )}
              {rating > 0 && <span className="ad-dot">&middot;</span>}
              {reviewCount > 0 && (
                <span className="ad-meta-link">{reviewCount} review{reviewCount !== 1 ? 's' : ''}</span>
              )}
              {reviewCount > 0 && <span className="ad-dot">&middot;</span>}
              <span className="ad-meta-link">
                <svg className="ad-superhost-icon" viewBox="0 0 16 16"><path d="M8 0L10.2 5.5H16L11.4 8.9L13.2 14.5L8 11L2.8 14.5L4.6 8.9L0 5.5H5.8L8 0Z" fill="currentColor"/></svg>
                Superhost
              </span>
              <span className="ad-dot">&middot;</span>
              <span className="ad-meta-link">{locationStr}</span>
            </div>
            <div className="ad-title-actions">
              <button className="ad-action-btn">
                <svg viewBox="0 0 32 32"><path d="M27 18v14H5V18H2l14-15 14 15h-3zm-3-1L16 8.798 8 17v13h16V17z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M13 29v-8h6v8" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                Share
              </button>
              <button className="ad-action-btn">
                <svg viewBox="0 0 32 32"><path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 00-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 00-9.9 0A6.98 6.98 0 002 11c0 7 7 12.27 14 17z" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                Save
              </button>
            </div>
          </div>
        </section>

        <section className="ad-gallery">
          <div className="ad-gallery-main">
            <img src={mainImage} alt={accommodation.title} onError={(e) => { e.target.src = 'https://placehold.co/800x500/f7f7f7/484848?text=No+Image'; }} />
          </div>
          <div className="ad-gallery-grid">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`ad-gallery-thumb ad-thumb-${i}`}>
                {thumbs[i] ? (
                  <img src={thumbs[i]} alt={`View ${i + 2}`} onError={(e) => { e.target.src = 'https://placehold.co/400x300/f7f7f7/484848?text=No+Image'; }} />
                ) : (
                  <div className="ad-thumb-placeholder" />
                )}
              </div>
            ))}
          </div>
          <button className="ad-show-photos" onClick={() => {}}>
            <svg viewBox="0 0 16 16"><path d="M3 3h4v4H3V3zm6 0h4v4H9V3zM3 9h4v4H3V9zm6 0h4v4H9V9z" fill="currentColor"/></svg>
            Show all photos
          </button>
        </section>

        <section className="ad-body">
          <div className="ad-info">

            <div className="ad-host-row">
              <div>
                <h2>Entire rental unit hosted by {hostName}</h2>
                <p className="ad-host-details">
                  {accommodation.maxGuests || 2} guests &middot; 1 bedroom &middot; 1 bed &middot; 1 bath
                </p>
              </div>
              <div className="ad-host-avatar">{hostName.charAt(0)}</div>
            </div>

            <div className="ad-divider" />

            <div className="ad-highlights">
              <div className="ad-highlight">
                <svg viewBox="0 0 32 32"><path d="M24 4a8 8 0 010 16h-6v-4h6a4 4 0 000-8H8a4 4 0 000 8h6v4H8a8 8 0 010-16h16zM7 24h18v2H7v-2z" fill="currentColor"/></svg>
                <div>
                  <h3>Entire home</h3>
                  <p>You'll have the apartment to yourself.</p>
                </div>
              </div>
              <div className="ad-highlight">
                <svg viewBox="0 0 32 32"><path d="M16 1a15 15 0 110 30 15 15 0 010-30zm-3.5 21.5l11-11-1.41-1.42L13.5 18.67l-3.59-3.58L8.5 16.5l5 5z" fill="currentColor"/></svg>
                <div>
                  <h3>Enhanced Clean</h3>
                  <p>This host committed to Airbnb's 5-step enhanced cleaning process. <span className="ad-show-more">Show more</span></p>
                </div>
              </div>
              <div className="ad-highlight">
                <svg viewBox="0 0 32 32"><path d="M16.84 27.16v-2.07a5.74 5.74 0 01-4.53-2.82L14.1 21a3.78 3.78 0 002.74 1.63v-4.2l-.59-.16C14.15 17.65 12 16.64 12 14.05a3.6 3.6 0 013.58-3.63v-1.7h1.26v1.7a5.22 5.22 0 013.84 2.42l-1.78 1.26a3.4 3.4 0 00-2.06-1.42v3.95l.71.2c2.28.65 4.45 1.7 4.45 4.47a4.07 4.07 0 01-4.16 4.07v2.08h-1zM14 14.05c0 1.16 1.08 1.7 2.58 2.17v-4.1A1.62 1.62 0 0014 14.05zm5 7.05c0-1.3-1.18-1.88-2.74-2.38v4.55a2.1 2.1 0 002.74-2.17z" fill="currentColor"/></svg>
                <div>
                  <h3>Self check-in</h3>
                  <p>Check yourself in with the lockbox.</p>
                </div>
              </div>
              <div className="ad-highlight">
                <svg viewBox="0 0 32 32"><path d="M16 2a14 14 0 110 28 14 14 0 010-28zm0 2a12 12 0 100 24 12 12 0 000-24zm1 5v11.17l4.24 4.24-1.42 1.41L15 20.99V9h2z" fill="currentColor"/></svg>
                <div>
                  <h3>Free cancellation before Feb 14</h3>
                </div>
              </div>
            </div>

            <div className="ad-divider" />

            <div className="ad-description">
              <p>{accommodation.subtitle || accommodation.title}</p>
              <p>
                Located in {locationStr}, this beautiful {accommodation.category?.toLowerCase() || ''} property
                offers an unforgettable stay. Whether you're looking for relaxation or adventure,
                this place has everything you need for a perfect getaway.
              </p>
              <button className="ad-show-more">Show more &gt;</button>
            </div>

            <div className="ad-divider" />

            <div className="ad-sleep-section">
              <h2>Where you'll sleep</h2>
              <div className="ad-sleep-card">
                <img src={mainImage} alt="Bedroom" className="ad-sleep-img-real" onError={(e) => { e.target.src = 'https://placehold.co/300x200/f7f7f7/484848?text=Bedroom'; }} />
                <h3>Bedroom</h3>
                <p>1 queen bed</p>
              </div>
            </div>

            <div className="ad-divider" />

            {amenities.length > 0 && (
              <div className="ad-amenities">
                <h2>What this place offers</h2>
                <div className="ad-amenities-grid">
                  {amenities.slice(0, 10).map((a, i) => {
                    const name = typeof a === 'string' ? a : a.name;
                    return (
                      <div key={i} className="ad-amenity">
                        {getAmenityIcon(name)}
                        <span>{name}</span>
                      </div>
                    );
                  })}
                </div>
                <button className="ad-show-amenities-btn">Show all {amenities.length} amenities</button>
              </div>
            )}

            <div className="ad-divider" />

            <div className="ad-calendar-section">
              <h2>{nights > 0 ? `${nights} nights in ${city || 'this city'}` : `Select dates in ${city || 'this city'}`}</h2>
              {nights > 0 && <p className="ad-calendar-dates">{new Date(checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} – {new Date(checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>}
              <div className="ad-calendar-grid">
                {(() => {
                  const base = checkIn ? new Date(checkIn) : new Date();
                  const months = [0, 1].map(offset => {
                    const d = new Date(base.getFullYear(), base.getMonth() + offset, 1);
                    const year = d.getFullYear();
                    const month = d.getMonth();
                    const firstDay = d.getDay();
                    const daysInMonth = new Date(year, month + 1, 0).getDate();
                    const days = [];
                    for (let i = 0; i < firstDay; i++) days.push(null);
                    for (let i = 1; i <= daysInMonth; i++) days.push(i);
                    const ciDate = checkIn ? new Date(checkIn) : null;
                    const coDate = checkOut ? new Date(checkOut) : null;
                    return (
                      <div key={offset} className="ad-cal-month">
                        <h3>{d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
                        <div className="ad-cal-weekdays">
                          {['Su','Mo','Tu','We','Th','Fr','Sa'].map(w => <span key={w}>{w}</span>)}
                        </div>
                        <div className="ad-cal-days">
                          {days.map((day, i) => {
                            if (!day) return <span key={`e${i}`} className="ad-cal-empty" />;
                            const current = new Date(year, month, day);
                            const isCheckIn = ciDate && current.toDateString() === ciDate.toDateString();
                            const isCheckOut = coDate && current.toDateString() === coDate.toDateString();
                            const isInRange = ciDate && coDate && current > ciDate && current < coDate;
                            let cls = 'ad-cal-day';
                            if (isCheckIn || isCheckOut) cls += ' ad-cal-selected';
                            else if (isInRange) cls += ' ad-cal-in-range';
                            return <span key={i} className={cls}>{day}</span>;
                          })}
                        </div>
                      </div>
                    );
                  });
                  return months;
                })()}
              </div>
            </div>

            <div className="ad-divider" />

            <section className="ad-reviews-section">
              <div className="ad-reviews-header">
                {rating > 0 && (
                  <>
                    {STAR_SVG}
                    <h2>{rating.toFixed(1)} &middot; {reviewCount} review{reviewCount !== 1 ? 's' : ''}</h2>
                  </>
                )}
                {!rating && <h2>Reviews</h2>}
              </div>

              {rating > 0 && (
                <div className="ad-rating-bars">
                  {RATING_CATEGORIES.map((cat) => (
                    <div key={cat} className="ad-rating-bar-row">
                      <span className="ad-rating-bar-label">{cat}</span>
                      <div className="ad-rating-bar-track">
                        <div className="ad-rating-bar-fill" style={{ width: `${(rating / 5) * 100}%` }} />
                      </div>
                      <span className="ad-rating-bar-score">{rating.toFixed(1)}</span>
                    </div>
                  ))}
                </div>
              )}

              {accommodation.reviews?.length > 0 ? (
                <>
                  <div className="ad-reviews-grid">
                    {accommodation.reviews.map((r, i) => (
                      <div key={i} className="ad-review">
                        <div className="ad-review-top">
                          <div className="ad-review-avatar">{(r.user?.firstName || 'G').charAt(0)}</div>
                          <div>
                            <p className="ad-review-name">{r.user?.firstName || 'Guest'}</p>
                            <p className="ad-review-date">{r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''}</p>
                          </div>
                        </div>
                        <p className="ad-review-text">{r.comment || r.text}</p>
                        <button className="ad-show-more">Show more</button>
                      </div>
                    ))}
                  </div>
                  <button className="ad-show-reviews-btn">Show all {reviewCount} reviews</button>
                </>
              ) : (
                <p className="ad-no-reviews">No reviews yet. Be the first to leave a review!</p>
              )}
            </section>

            <div className="ad-divider" />

            <div className="ad-host-section">
              <div className="ad-host-section-top">
                <div className="ad-host-section-avatar">{hostName.charAt(0)}</div>
                <div>
                  <h2>Hosted by {hostName} {hostLast}</h2>
                  <p className="ad-host-joined">Joined in March 2019</p>
                </div>
              </div>
              <div className="ad-host-stats">
                {reviewCount > 0 && <span>{reviewCount} Reviews</span>}
                <span>
                  <svg viewBox="0 0 32 32" width="16" height="16"><path d="M16 1a15 15 0 110 30 15 15 0 010-30zm-3.5 21.5l11-11-1.41-1.42L13.5 18.67l-3.59-3.58L8.5 16.5l5 5z" fill="currentColor"/></svg>
                  Identity verified
                </span>
                <span>
                  <svg viewBox="0 0 16 16" width="16" height="16"><path d="M8 0L10.2 5.5H16L11.4 8.9L13.2 14.5L8 11L2.8 14.5L4.6 8.9L0 5.5H5.8L8 0Z" fill="currentColor"/></svg>
                  Superhost
                </span>
              </div>
              <p className="ad-host-desc">
                {hostName} is a Superhost. Superhosts are experienced, highly rated hosts who are committed
                to providing great stays for guests.
              </p>
              <button className="ad-contact-host-btn">Contact Host</button>
            </div>

            <div className="ad-divider" />

            <div className="ad-things-to-know">
              <h2>Things to know</h2>
              <div className="ad-things-grid">
                <div className="ad-things-col">
                  <h3>House rules</h3>
                  <p>Check-in: After 4:00 PM</p>
                  <p>Checkout: 10:00 AM</p>
                  <p>Self check-in with lockbox</p>
                  <p>No smoking</p>
                  <p>No pets</p>
                  <button className="ad-show-more">Show more &gt;</button>
                </div>
                <div className="ad-things-col">
                  <h3>Health & safety</h3>
                  <p>Committed to Airbnb's enhanced cleaning process</p>
                  <p>Carbon monoxide alarm</p>
                  <p>Smoke alarm</p>
                  <button className="ad-show-more">Show more &gt;</button>
                </div>
                <div className="ad-things-col">
                  <h3>Cancellation policy</h3>
                  <p>Free cancellation before Feb 14</p>
                  <p>Review the full cancellation policy which applies even if you cancel for illness or disruptions caused by COVID-19.</p>
                  <button className="ad-show-more">Show more &gt;</button>
                </div>
              </div>
            </div>

          </div>

          <div className="ad-sidebar">
            <div className="ad-booking-card">
              <div className="ad-booking-header">
                <div className="ad-booking-price">
                  <span className="ad-price-amount">${price}</span>
                  <span className="ad-price-label"> / night</span>
                </div>
                {rating > 0 && (
                  <div className="ad-booking-rating">
                    {STAR_SVG}
                    <span>{rating.toFixed(1)}</span>
                    <span className="ad-dot">&middot;</span>
                    <span className="ad-booking-reviews">{reviewCount} review{reviewCount !== 1 ? 's' : ''}</span>
                  </div>
                )}
              </div>

              <div className="ad-booking-form">
                <div className="ad-booking-dates">
                  <div className="ad-booking-field ad-field-left">
                    <label>CHECK-IN</label>
                    <input type="date" value={checkIn} onChange={(e) => { setCheckIn(e.target.value); setShowPayment(false); }} />
                  </div>
                  <div className="ad-booking-field ad-field-right">
                    <label>CHECKOUT</label>
                    <input type="date" value={checkOut} onChange={(e) => { setCheckOut(e.target.value); setShowPayment(false); }} />
                  </div>
                </div>
                <div className="ad-booking-field ad-field-bottom">
                  <label>GUESTS</label>
                  <select value={guests} onChange={(e) => setGuests(parseInt(e.target.value))}>
                    {Array.from({ length: 10 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1} guest{i > 0 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              {showPayment && (
                <div className="ad-payment-section">
                  <h4>Payment details</h4>
                  <div className="ad-payment-form">
                    <div className="ad-payment-field ad-payment-full">
                      <label>CARD NUMBER</label>
                      <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="1234 5678 9012 3456" maxLength="19" />
                    </div>
                    <div className="ad-payment-row">
                      <div className="ad-payment-field">
                        <label>EXPIRY DATE</label>
                        <input type="text" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} placeholder="MM/YY" maxLength="5" />
                      </div>
                      <div className="ad-payment-field">
                        <label>CVV</label>
                        <input type="text" value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" maxLength="4" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {reserveError && <p className="ad-reserve-error">{reserveError}</p>}
              {reserveSuccess && <p className="ad-reserve-success">Reservation confirmed! Redirecting...</p>}

              <button className="ad-reserve-btn" onClick={handleReserve} disabled={reserving}>
                {reserving ? 'Reserving...' : showPayment ? 'Confirm & Pay' : 'Reserve'}
              </button>

              {!showPayment && <p className="ad-charge-note">You won't be charged yet</p>}

              {nights > 0 && (
                <div className="ad-price-breakdown">
                  <div className="ad-breakdown-row">
                    <span>${price} x {nights} night{nights > 1 ? 's' : ''}</span>
                    <span>${subtotal}</span>
                  </div>
                  {weeklyDiscount > 0 && (
                    <div className="ad-breakdown-row ad-discount">
                      <span>Weekly discount</span>
                      <span>-${weeklyDiscount}</span>
                    </div>
                  )}
                  <div className="ad-breakdown-row">
                    <span>Cleaning fee</span>
                    <span>${cleaningFee}</span>
                  </div>
                  <div className="ad-breakdown-row">
                    <span>Service fee</span>
                    <span>${serviceFee}</span>
                  </div>
                  <div className="ad-breakdown-row">
                    <span>Occupancy taxes and fees</span>
                    <span>${occupancyTaxes}</span>
                  </div>
                  <div className="ad-breakdown-total">
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                </div>
              )}

              <div className="ad-report-listing">
                <svg viewBox="0 0 32 32" width="16" height="16"><path d="M5 3v26h2V18h9l1 2h10V5H17l-1 2H7V3H5z" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                <span>Report this listing</span>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
