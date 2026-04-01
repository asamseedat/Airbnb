import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <svg
            viewBox="0 0 1000 1000"
            width="48"
            height="48"
            fill="#FF5A5F"
          >
            <path d="M499.3 736.7c-51-64-81.3-120.4-91.5-168.2-9.1-43-3.8-79.4 15.7-108.4 15.7-23.3 38.3-37 68-40.8 30.5-3.8 58.4 5.3 83.8 27.4 21.4 18.6 36.3 43.3 44.7 73.8 11.5 42.1 6.1 90.2-16.1 143-22 52.4-55.5 102.4-100.4 149-2.1 2.3-4.2 4.6-4.2 4.6s-2.1-2.3-4.2-4.6c0 0 .1.1.2.2zM849 462.6c-21.6-68.7-68.3-120.8-130.9-149.8-34-15.7-71.8-23.9-112-24.2-50.6-.3-101.2 13-148.4 38.3-23.7 12.7-45.4 28.2-65.4 46.2-20-18-41.7-33.5-65.4-46.2-47.2-25.3-97.8-38.6-148.4-38.3-40.2.3-78 8.5-112 24.2-62.6 29-109.3 81.1-130.9 149.8-24.8 79-8 173.5 49.7 280.2 43.1 79.8 104.7 157.1 183.2 229.5 35.9 33.2 71.3 62.4 101.9 84.9 15.3 11.3 28.5 20.3 39.2 26.8 10.7 6.5 19.3 10.7 25.1 12.7 4 1.4 8.2 2.1 12.5 2.1s8.5-.7 12.5-2.1c5.8-2 14.4-6.2 25.1-12.7 10.7-6.5 23.9-15.5 39.2-26.8 30.6-22.5 66-51.7 101.9-84.9 78.5-72.4 140.1-149.7 183.2-229.5 57.7-106.7 74.5-201.2 49.7-280.2z" />
          </svg>
          <h1 className="login-title">Admin Dashboard</h1>
          <p className="login-subtitle">Log in to manage your listings</p>
        </div>

        {error && (
          <div className="login-error">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            {error}
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-form-group">
            <label className="login-label" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="login-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              autoFocus
            />
          </div>

          <div className="login-form-group">
            <label className="login-label" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="login-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="login-btn-loading">
                <span className="spinner"></span>
                Logging in...
              </span>
            ) : (
              'Log in'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
