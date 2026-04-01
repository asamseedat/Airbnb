import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CategoryBar from '../components/CategoryBar';
import AccommodationCard from '../components/AccommodationCard';
import api from '../services/api';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [accommodations, setAccommodations] = useState([]);
  const [filteredAccommodations, setFilteredAccommodations] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAccommodations();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const filtered = accommodations.filter((acc) => {
        const cat = acc.category || acc.type || '';
        return cat.toLowerCase() === selectedCategory.toLowerCase();
      });
      setFilteredAccommodations(filtered);
    } else {
      setFilteredAccommodations(accommodations);
    }
  }, [selectedCategory, accommodations]);

  const fetchAccommodations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/accommodations');
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.accommodations || response.data.data || [];
      setAccommodations(data);
      setFilteredAccommodations(data);
    } catch (err) {
      console.error('Failed to fetch accommodations:', err);
      setError('Failed to load accommodations. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const inspirationCards = accommodations.slice(0, 4);

  return (
    <div className="home-page">
      <Header />

      <section className="hero-banner">
        <div className="hero-overlay">
          <h1 className="hero-title">Not sure where to go? Perfect.</h1>
          <button className="hero-btn" onClick={() => navigate('/search')}>
            I'm flexible
          </button>
        </div>
      </section>

      {inspirationCards.length > 0 && (
        <section className="inspiration-section">
          <h2 className="section-heading">Inspiration for your next trip</h2>
          <div className="inspiration-grid">
            {inspirationCards.map((acc) => {
              const accId = acc._id || acc.id;
              const img = acc.images?.main || (Array.isArray(acc.images) && acc.images[0]) || acc.image || 'https://placehold.co/600x400/f7f7f7/484848?text=No+Image';
              const city = acc.location?.city || acc.city || 'Unknown City';
              const country = acc.location?.country || acc.country || '';
              return (
                <div
                  key={accId}
                  className="inspiration-card"
                  onClick={() => navigate(`/accommodation/${accId}`)}
                >
                  <img
                    src={img}
                    alt={city}
                    className="inspiration-card-img"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = 'https://placehold.co/600x400/f7f7f7/484848?text=No+Image';
                    }}
                  />
                  <p className="inspiration-card-city">{city}</p>
                  {country && <p className="inspiration-card-distance">{country}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <CategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="home-main">
        {loading ? (
          <div className="home-loading">
            <div className="loading-grid">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-image" />
                  <div className="skeleton-text skeleton-text-lg" />
                  <div className="skeleton-text skeleton-text-sm" />
                  <div className="skeleton-text skeleton-text-md" />
                </div>
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="home-error">
            <p>{error}</p>
            <button className="retry-button" onClick={fetchAccommodations}>
              Try again
            </button>
          </div>
        ) : filteredAccommodations.length === 0 ? (
          <div className="home-empty">
            <h2>No accommodations found</h2>
            <p>Try adjusting your search or filter to find what you are looking for.</p>
            {selectedCategory && (
              <button
                className="clear-filter-button"
                onClick={() => setSelectedCategory(null)}
              >
                Clear filter
              </button>
            )}
          </div>
        ) : (
          <div className="accommodations-grid">
            {filteredAccommodations.map((acc) => (
              <AccommodationCard
                key={acc._id || acc.id}
                accommodation={acc}
              />
            ))}
          </div>
        )}
      </main>

      <section className="hosting-banner">
        <div className="hosting-banner-content">
          <div className="hosting-banner-text">
            <h2>Questions about hosting?</h2>
            <button
              className="hosting-banner-btn"
              onClick={() => navigate('/host')}
            >
              Ask a Superhost
            </button>
          </div>
          <div className="hosting-banner-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400"
              alt="Superhost"
              className="hosting-banner-img"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
