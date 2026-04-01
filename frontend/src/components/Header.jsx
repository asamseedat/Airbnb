import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

export default function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { searchParams, setSearchParams } = useSearch();
  const { theme, toggleTheme } = useTheme();
  const [showDropdown, setShowDropdown] = useState(false);
  const [localSearch, setLocalSearch] = useState({
    location: searchParams.location || '',
    checkIn: searchParams.checkIn || '',
    checkOut: searchParams.checkOut || '',
    guests: searchParams.guests || 1,
  });
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = () => {
    setSearchParams(localSearch);
    const params = new URLSearchParams();
    if (localSearch.location) params.set('location', localSearch.location);
    if (localSearch.checkIn) params.set('checkIn', localSearch.checkIn);
    if (localSearch.checkOut) params.set('checkOut', localSearch.checkOut);
    if (localSearch.guests > 1) params.set('guests', localSearch.guests);
    navigate(`/search?${params.toString()}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          <svg className="logo-icon" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
            <path d="M499.3 736.7c-51.5-4.1-105.7-14.1-155.5-48.5-37-25.8-65.3-62.5-78.8-105.2-18.6-58.8-12.4-129 24.5-179.7 42.1-57.5 109.1-82.2 175.4-83.5 66.3 1.3 133.3 26 175.4 83.5 36.9 50.8 43.1 120.9 24.5 179.7-13.5 42.7-41.8 79.4-78.8 105.2-49.7 34.4-104 44.4-155.5 48.5-3.8.3-7.5.5-11.2.5zm0-64c36.8-3 76.4-11.4 111.6-36 27.5-19.2 48.6-46.9 58.7-78.8 13.9-43.9 9.3-96.7-18.2-134.2-31.4-42.9-81.4-61.4-130.9-62.4h-22.4c-49.5 1-99.5 19.5-130.9 62.4-27.5 37.5-32.1 90.3-18.2 134.2 10.1 31.9 31.2 59.6 58.7 78.8 35.2 24.6 74.8 33 111.6 36zm-14.7-100.2c-18-5.5-35.7-15.7-49.4-32.4-13.7-16.6-20-38.3-16.1-59.6 5.6-30.7 30.2-54.3 60-60.2 32.4-6.5 67.2 7.1 83.4 35.8 10.8 19.2 13.3 42.5 5.7 63.3-7.5 20.6-23.3 36.6-42.9 45.4-13.2 5.9-27.1 8.8-40.7 7.7z" fill="#FF5A5F"/>
          </svg>
          <span className="logo-text">airbnb</span>
        </Link>

        <div className="header-search">
          <div className="search-bar">
            <div className="search-field search-field-location">
              <label>Where</label>
              <input
                type="text"
                placeholder="Search destinations"
                value={localSearch.location}
                onChange={(e) => setLocalSearch({ ...localSearch, location: e.target.value })}
                onKeyDown={handleKeyDown}
              />
            </div>
            <div className="search-divider" />
            <div className="search-field search-field-date">
              <label>Check in</label>
              <input
                type="date"
                value={localSearch.checkIn}
                onChange={(e) => setLocalSearch({ ...localSearch, checkIn: e.target.value })}
                onKeyDown={handleKeyDown}
              />
            </div>
            <div className="search-divider" />
            <div className="search-field search-field-date">
              <label>Check out</label>
              <input
                type="date"
                value={localSearch.checkOut}
                onChange={(e) => setLocalSearch({ ...localSearch, checkOut: e.target.value })}
                onKeyDown={handleKeyDown}
              />
            </div>
            <div className="search-divider" />
            <div className="search-field search-field-guests">
              <label>Guests</label>
              <input
                type="number"
                min="1"
                max="16"
                placeholder="Add guests"
                value={localSearch.guests}
                onChange={(e) => setLocalSearch({ ...localSearch, guests: parseInt(e.target.value) || 1 })}
                onKeyDown={handleKeyDown}
              />
            </div>
            <button className="search-button" onClick={handleSearch} aria-label="Search">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false">
                <path d="M13 0C5.82 0 0 5.82 0 13s5.82 13 13 13 13-5.82 13-13S20.18 0 13 0zm0 24C6.925 24 2 19.075 2 13S6.925 2 13 2s11 4.925 11 11-4.925 11-11 11zm18.707 6.293l-8.4-8.4a1 1 0 00-1.414 1.414l8.4 8.4a1 1 0 001.414-1.414z" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="header-right-group">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme" title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>

          <div className="header-profile" ref={dropdownRef}>
          {user ? (
            <>
              <button
                className="profile-button"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <svg className="hamburger-icon" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <g fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 8h28M2 16h28M2 24h28" />
                  </g>
                </svg>
                <div className="user-avatar">
                  {user.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'}
                </div>
              </button>
              {showDropdown && (
                <div className="profile-dropdown">
                  <Link to="/reservations" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                    My Reservations
                  </Link>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item" onClick={handleLogout}>
                    Log out
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <button
                className="profile-button"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <svg className="hamburger-icon" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <g fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 8h28M2 16h28M2 24h28" />
                  </g>
                </svg>
                <svg className="guest-icon" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M16 .7C7.56.7.7 7.56.7 16S7.56 31.3 16 31.3 31.3 24.44 31.3 16 24.44.7 16 .7zm0 28c-4.02 0-7.6-1.88-9.93-4.81a12.43 12.43 0 016.45-4.4A6.5 6.5 0 0116 9a6.5 6.5 0 013.48 10.49 12.43 12.43 0 016.45 4.4A12.58 12.58 0 0116 28.7z" fill="currentColor"/>
                </svg>
              </button>
              {showDropdown && (
                <div className="profile-dropdown">
                  <Link to="/login" className="dropdown-item dropdown-item-bold" onClick={() => setShowDropdown(false)}>
                    Log in
                  </Link>
                  <Link to="/register" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                    Sign up
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
        </div>
      </div>
    </header>
  );
}
