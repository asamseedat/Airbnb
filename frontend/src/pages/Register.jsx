import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Register.css';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNumber: '',
    country: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await register(formData);
      navigate('/', { replace: true });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Registration failed. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-header">
        <Link to="/" className="register-logo">
          <span className="register-logo-text">airbnb</span>
        </Link>
      </div>
      <div className="register-container">
        <div className="register-card">
          <div className="register-card-header">
            <h1>Sign up</h1>
          </div>
          <div className="register-card-body">
            <h2>Welcome to Airbnb</h2>

            {error && <div className="register-error">{error}</div>}

            <form onSubmit={handleSubmit} className="register-form">
              <div className="form-group-register">
                <div className="input-wrapper-reg">
                  <label htmlFor="firstName">First name</label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    autoComplete="given-name"
                  />
                </div>
                <div className="input-wrapper-reg">
                  <label htmlFor="lastName">Last name</label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    autoComplete="family-name"
                  />
                </div>
                <div className="register-name-note">
                  Make sure it matches the name on your government ID.
                </div>
              </div>

              <div className="form-group-register">
                <div className="input-wrapper-reg">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    autoComplete="email"
                  />
                </div>
                <div className="register-field-note">
                  We'll email you trip confirmations and receipts.
                </div>
              </div>

              <div className="form-group-register">
                <div className="input-wrapper-reg">
                  <label htmlFor="password">Password</label>
                  <input
                    id="password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    autoComplete="new-password"
                  />
                </div>
              </div>

              <div className="form-group-register">
                <div className="input-wrapper-reg">
                  <label htmlFor="phoneNumber">Phone number</label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="Phone number (optional)"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="form-group-register">
                <div className="input-wrapper-reg">
                  <label htmlFor="country">Country/Region</label>
                  <input
                    id="country"
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Country or region (optional)"
                    autoComplete="country"
                  />
                </div>
              </div>

              <p className="register-terms">
                By selecting <strong>Agree and continue</strong>, I agree to Airbnb's{' '}
                <a href="#">Terms of Service</a>, <a href="#">Payments Terms of Service</a>, and{' '}
                <a href="#">Nondiscrimination Policy</a> and acknowledge the{' '}
                <a href="#">Privacy Policy</a>.
              </p>

              <button
                type="submit"
                className="register-submit"
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Agree and continue'}
              </button>
            </form>

            <div className="register-divider">
              <span>or</span>
            </div>

            <p className="register-switch">
              Already have an account?{' '}
              <Link to="/login" className="register-switch-link">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
