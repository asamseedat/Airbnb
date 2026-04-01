import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/login');
  };

  const getInitials = () => {
    const first = user?.firstName || user?.name || 'U';
    const last = user?.lastName || '';
    return (first.charAt(0) + (last ? last.charAt(0) : '')).toUpperCase();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <svg
            className="header-logo-icon"
            viewBox="0 0 1000 1000"
            width="28"
            height="28"
            fill="#FF385C"
          >
            <path d="M499.3 736.7c-51-64-81.3-120.4-91.5-168.2-9.1-43-3.8-79.4 15.7-108.4 15.7-23.3 38.3-37 68-40.8 30.5-3.8 58.4 5.3 83.8 27.4 21.4 18.6 36.3 43.3 44.7 73.8 11.5 42.1 6.1 90.2-16.1 143-22 52.4-55.5 102.4-100.4 149-2.1 2.3-4.2 4.6-4.2 4.6s-2.1-2.3-4.2-4.6c0 0 .1.1.2.2zM849 462.6c-21.6-68.7-68.3-120.8-130.9-149.8-34-15.7-71.8-23.9-112-24.2-50.6-.3-101.2 13-148.4 38.3-23.7 12.7-45.4 28.2-65.4 46.2-20-18-41.7-33.5-65.4-46.2-47.2-25.3-97.8-38.6-148.4-38.3-40.2.3-78 8.5-112 24.2-62.6 29-109.3 81.1-130.9 149.8-24.8 79-8 173.5 49.7 280.2 43.1 79.8 104.7 157.1 183.2 229.5 35.9 33.2 71.3 62.4 101.9 84.9 15.3 11.3 28.5 20.3 39.2 26.8 10.7 6.5 19.3 10.7 25.1 12.7 4 1.4 8.2 2.1 12.5 2.1s8.5-.7 12.5-2.1c5.8-2 14.4-6.2 25.1-12.7 10.7-6.5 23.9-15.5 39.2-26.8 30.6-22.5 66-51.7 101.9-84.9 78.5-72.4 140.1-149.7 183.2-229.5 57.7-106.7 74.5-201.2 49.7-280.2z" />
          </svg>
          <span className="header-logo-text">airbnb</span>
        </Link>

        <div className="header-right">
          {isAuthenticated && (
            <>
              <span className="header-username">
                {user?.firstName || user?.name || 'John Doe'}
              </span>
              <button
                className="header-hamburger"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                ref={dropdownRef}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>

                {dropdownOpen && (
                  <div className="header-dropdown">
                    <button
                      className="header-dropdown-item header-dropdown-logout"
                      onClick={handleLogout}
                    >
                      Log Out
                    </button>
                  </div>
                )}
              </button>
              <div className="header-avatar">
                {getInitials()}
              </div>
            </>
          )}
          {!isAuthenticated && (
            <Link to="/login" className="header-login-link">
              Log In
            </Link>
          )}
        </div>
      </div>

      {isAuthenticated && (
        <nav className="header-tabs">
          <div className="header-tabs-inner">
            <Link
              to="/reservations"
              className={`header-tab ${isActive('/reservations') ? 'header-tab-active' : ''}`}
            >
              View Reservations
            </Link>
            <Link
              to="/dashboard"
              className={`header-tab ${isActive('/dashboard') ? 'header-tab-active' : ''}`}
            >
              View Listings
            </Link>
            <Link
              to="/create"
              className={`header-tab ${isActive('/create') ? 'header-tab-active' : ''}`}
            >
              Create Listing
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
