import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AccommodationCard.css';

export default function AccommodationCard({ accommodation, variant = 'grid' }) {
  const navigate = useNavigate();
  const [isFavorited, setIsFavorited] = useState(false);

  const {
    _id,
    id,
    title,
    images,
    image,
    location,
    city,
    country,
    price,
    pricePerNight,
    rating,
    averageRating,
    host,
    availability,
    dates,
    type,
    category,
    guests,
    bedrooms,
    beds,
    bathrooms,
    amenities,
    reviewCount,
    reviews,
  } = accommodation;

  const accommodationId = _id || id;
  const displayImage = images?.main || (Array.isArray(images) && images[0]) || image || 'https://placehold.co/600x400/f7f7f7/484848?text=No+Image';
  const displayCity = location?.city || city || 'Unknown City';
  const displayCountry = location?.country || country || '';
  const displayPrice = pricePerNight || price || 0;
  const displayRating = averageRating || rating || 'New';
  const locationText = displayCountry ? `${displayCity}, ${displayCountry}` : displayCity;
  const subtitle = title || (host ? `Hosted by ${host.name || host}` : 'Entire rental unit');
  const dateRange = availability?.start && availability?.end
    ? `${new Date(availability.start).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${new Date(availability.end).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
    : dates || null;
  const displayType = category || type || 'Entire home';
  const totalReviews = reviewCount || (Array.isArray(reviews) ? reviews.length : 0);

  const handleClick = () => {
    navigate(`/accommodation/${accommodationId}`);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  if (variant === 'horizontal') {
    const detailParts = [];
    if (guests) detailParts.push(`${guests} guests`);
    detailParts.push(displayType);
    if (beds) detailParts.push(`${beds} beds`);
    if (bathrooms) detailParts.push(`${bathrooms} bath`);
    const detailText = detailParts.join(' \u00b7 ');

    const amenityList = Array.isArray(amenities) ? amenities.slice(0, 3).join(' \u00b7 ') : '';

    return (
      <div className="accommodation-card accommodation-card--horizontal" onClick={handleClick}>
        <div className="card-image-wrapper card-image-wrapper--horizontal">
          <img
            src={displayImage}
            alt={title || 'Accommodation'}
            className="card-image"
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://placehold.co/600x400/f7f7f7/484848?text=No+Image';
            }}
          />
          <button
            className={`card-favorite-btn${isFavorited ? ' favorited' : ''}`}
            onClick={handleFavoriteClick}
            aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="heart-icon">
              <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 00-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 00-9.9 0A6.98 6.98 0 002 11c0 7 7 12.27 14 17z" />
            </svg>
          </button>
        </div>
        <div className="card-info card-info--horizontal">
          <p className="card-type">{displayType} in {displayCity}</p>
          <h3 className="card-title--horizontal">{subtitle}</h3>
          <div className="card-divider" />
          <p className="card-details">{detailText}</p>
          {amenityList && <p className="card-amenities">{amenityList}</p>}
          <div className="card-bottom">
            <span className="card-rating--horizontal">
              {displayRating !== 'New' ? (
                <>
                  {typeof displayRating === 'number' ? displayRating.toFixed(1) : displayRating}
                  <svg className="star-icon" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 00-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 001.483 1.061L16 25.951l8.625 4.997a1 1 0 001.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 00-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 00-1.814 0z" fill="currentColor" />
                  </svg>
                  {totalReviews > 0 && <span className="card-review-count">({totalReviews} reviews)</span>}
                </>
              ) : (
                <span className="card-rating-new">New</span>
              )}
            </span>
            <p className="card-price">
              <span className="price-amount">${displayPrice}</span> /night
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="accommodation-card" onClick={handleClick}>
      <div className="card-image-wrapper">
        <img
          src={displayImage}
          alt={title || 'Accommodation'}
          className="card-image"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://placehold.co/600x400/f7f7f7/484848?text=No+Image';
          }}
        />
        <button
          className={`card-favorite-btn${isFavorited ? ' favorited' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="heart-icon">
            <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 00-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 00-9.9 0A6.98 6.98 0 002 11c0 7 7 12.27 14 17z" />
          </svg>
        </button>
      </div>
      <div className="card-info">
        <div className="card-header">
          <h3 className="card-location">{locationText}</h3>
          {displayRating !== 'New' ? (
            <span className="card-rating">
              <svg className="star-icon" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 00-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 001.483 1.061L16 25.951l8.625 4.997a1 1 0 001.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 00-.541-1.735l-9.86-1.271-4.127-8.885a1 1 0 00-1.814 0z" fill="currentColor" />
              </svg>
              {typeof displayRating === 'number' ? displayRating.toFixed(1) : displayRating}
            </span>
          ) : (
            <span className="card-rating card-rating-new">New</span>
          )}
        </div>
        <p className="card-subtitle">{subtitle}</p>
        {dateRange && <p className="card-dates">{dateRange}</p>}
        <p className="card-price">
          <span className="price-amount">${displayPrice}</span> night
        </p>
      </div>
    </div>
  );
}
