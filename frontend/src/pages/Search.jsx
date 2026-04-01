import { useState, useEffect, useMemo } from 'react';
import { useSearchParams as useRouterSearchParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../services/api';
import './Search.css';

const CITY_COORDS = {
  'malibu': [34.0259, -118.7798], 'aspen': [39.1911, -106.8175],
  'new york': [40.7128, -74.0060], 'cotswolds': [51.8330, -1.7833],
  'dubai': [25.2048, 55.2708], 'ubud': [-8.5069, 115.2625],
  'paris': [48.8566, 2.3522], 'como': [45.8080, 9.0852],
  'zermatt': [46.0207, 7.7491], 'sydney': [-33.8688, 151.2093],
  'scottsdale': [33.4942, -111.9261], 'monteverde': [10.3053, -84.8254],
};

function getCoords(acc, index) {
  const city = (acc.location?.city || '').toLowerCase();
  if (CITY_COORDS[city]) {
    const [lat, lng] = CITY_COORDS[city];
    return [lat + (Math.random() - 0.5) * 0.02, lng + (Math.random() - 0.5) * 0.02];
  }
  const fallback = [[40.7, -74.0], [48.8, 2.3], [34.0, -118.7], [51.5, -0.1], [25.2, 55.2],
    [-8.5, 115.2], [45.8, 9.0], [46.0, 7.7], [-33.8, 151.2], [33.4, -111.9]];
  return fallback[index % fallback.length];
}

function createPriceIcon(price, isActive) {
  return L.divIcon({
    className: 'price-marker-icon',
    html: `<div class="price-marker ${isActive ? 'price-marker-active' : ''}">$${price}</div>`,
    iconSize: [70, 30],
    iconAnchor: [35, 15],
  });
}

function FitBounds({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords.length > 0) {
      const bounds = L.latLngBounds(coords);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
    }
  }, [coords, map]);
  return null;
}

export default function Search() {
  const [routerParams] = useRouterSearchParams();
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = routerParams.get('location') || '';
  const checkIn = routerParams.get('checkIn') || '';
  const checkOut = routerParams.get('checkOut') || '';
  const guests = routerParams.get('guests') || '';

  useEffect(() => {
    fetchResults();
  }, [location, checkIn, checkOut, guests]);

  const fetchResults = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (location) params.location = location;
      if (checkIn) params.checkIn = checkIn;
      if (checkOut) params.checkOut = checkOut;
      if (guests) params.guests = guests;

      const response = await api.get('/accommodations/filter', { params });
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.accommodations || response.data.data || [];
      setResults(data);
    } catch (err) {
      console.error('Search failed:', err);
      try {
        const response = await api.get('/accommodations');
        const allData = Array.isArray(response.data)
          ? response.data
          : response.data.accommodations || response.data.data || [];
        const filtered = location
          ? allData.filter((a) => {
              const city = a.location?.city || a.city || '';
              const country = a.location?.country || a.country || '';
              const searchLower = location.toLowerCase();
              return (
                city.toLowerCase().includes(searchLower) ||
                country.toLowerCase().includes(searchLower)
              );
            })
          : allData;
        setResults(filtered);
      } catch {
        setError('Failed to load search results.');
        setResults([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const getDisplayImage = (acc) => {
    if (acc.images?.main) return acc.images.main;
    if (Array.isArray(acc.images) && acc.images.length > 0) return acc.images[0];
    if (acc.image) return acc.image;
    return 'https://placehold.co/600x400/f7f7f7/484848?text=No+Image';
  };

  const getPrice = (acc) => acc.pricePerNight || acc.price || 0;
  const getRating = (acc) => acc.averageRating || acc.rating || null;
  const getCity = (acc) => acc.location?.city || acc.city || 'Unknown';
  const getCountry = (acc) => acc.location?.country || acc.country || '';

  return (
    <div className="search-page">
      <Header />
      <main className="search-main">
        <div className="search-results-panel">
          <div className="search-results-header">
            <p className="search-results-count">
              {loading
                ? 'Searching...'
                : `${results.length} stay${results.length !== 1 ? 's' : ''}${location ? ` in ${location}` : ''}`}
            </p>
            <h1 className="search-results-title">
              {location ? `Stays in ${location}` : 'All stays'}
            </h1>
            <div className="search-filters-row">
              {checkIn && (
                <span className="search-filter-tag">{checkIn}</span>
              )}
              {checkOut && (
                <span className="search-filter-tag">{checkOut}</span>
              )}
              {guests && (
                <span className="search-filter-tag">{guests} guest{guests !== '1' ? 's' : ''}</span>
              )}
            </div>
          </div>

          {loading ? (
            <div className="search-loading">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="search-skeleton-card">
                  <div className="search-skeleton-image" />
                  <div className="search-skeleton-info">
                    <div className="skeleton-text skeleton-text-lg" />
                    <div className="skeleton-text skeleton-text-md" />
                    <div className="skeleton-text skeleton-text-sm" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="search-error">
              <p>{error}</p>
            </div>
          ) : results.length === 0 ? (
            <div className="search-empty">
              <h3>No results found</h3>
              <p>Try adjusting your search. Here are some tips:</p>
              <ul>
                <li>Change your destination</li>
                <li>Adjust your dates</li>
                <li>Remove some filters</li>
              </ul>
            </div>
          ) : (
            <div className="search-results-list">
              {results.map((acc) => {
                const accId = acc._id || acc.id;
                const city = getCity(acc);
                const country = getCountry(acc);
                const price = getPrice(acc);
                const rating = getRating(acc);

                return (
                  <div
                    key={accId}
                    className="search-result-card"
                    onClick={() => navigate(`/accommodation/${accId}`)}
                  >
                    <div className="result-card-image-wrapper">
                      <img
                        src={getDisplayImage(acc)}
                        alt={acc.title || 'Accommodation'}
                        className="result-card-image"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = 'https://placehold.co/600x400/f7f7f7/484848?text=No+Image';
                        }}
                      />
                    </div>
                    <div className="result-card-info">
                      <div className="result-card-top">
                        <p className="result-card-location">
                          {country ? `${city}, ${country}` : city}
                        </p>
                        {rating && (
                          <span className="result-card-rating">
                            <svg className="star-icon-sm" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                              <path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 00-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 001.483 1.061L16 25.951l8.625 4.997a1 1 0 001.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 00-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 00-1.814 0z" fill="currentColor"/>
                            </svg>
                            {typeof rating === 'number' ? rating.toFixed(1) : rating}
                          </span>
                        )}
                      </div>
                      <h3 className="result-card-title">{acc.title}</h3>
                      <p className="result-card-description">
                        {acc.description
                          ? acc.description.length > 120
                            ? acc.description.substring(0, 120) + '...'
                            : acc.description
                          : acc.subtitle || ''}
                      </p>
                      <div className="result-card-details">
                        {acc.maxGuests && <span>{acc.maxGuests} guests</span>}
                        {acc.bedrooms && <span>{acc.bedrooms} bedroom{acc.bedrooms > 1 ? 's' : ''}</span>}
                        {acc.bathrooms && <span>{acc.bathrooms} bath{acc.bathrooms > 1 ? 's' : ''}</span>}
                      </div>
                      <p className="result-card-price">
                        <span className="price-bold">${price}</span> night
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="search-map-panel">
          {!loading && results.length > 0 ? (
            <MapContainer center={[30, 0]} zoom={2} className="search-leaflet-map" zoomControl={false} scrollWheelZoom={true}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              />
              <FitBounds coords={results.map((acc, i) => getCoords(acc, i))} />
              {results.map((acc, i) => {
                const coords = getCoords(acc, i);
                const price = getPrice(acc);
                const accId = acc._id || acc.id;
                return (
                  <Marker key={accId} position={coords} icon={createPriceIcon(price, false)}>
                    <Popup className="map-popup">
                      <div className="map-popup-content" onClick={() => navigate(`/accommodation/${accId}`)}>
                        <img src={getDisplayImage(acc)} alt={acc.title} className="map-popup-img" onError={(e) => { e.target.src = 'https://placehold.co/200x130/f7f7f7/484848?text=No+Image'; }} />
                        <div className="map-popup-info">
                          <p className="map-popup-title">{acc.title}</p>
                          <p className="map-popup-price"><strong>${price}</strong> night</p>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          ) : (
            <div className="map-empty-state">
              {loading ? <p>Loading map...</p> : <p>No locations to show</p>}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
