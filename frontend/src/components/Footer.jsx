import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-columns">
          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Safety information</a></li>
              <li><a href="#">Cancellation options</a></li>
              <li><a href="#">Our COVID-19 Response</a></li>
              <li><a href="#">Supporting people with disabilities</a></li>
              <li><a href="#">Report a neighborhood concern</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Community</h4>
            <ul>
              <li><a href="#">Airbnb.org: disaster relief housing</a></li>
              <li><a href="#">Support: Afghan refugees</a></li>
              <li><a href="#">Celebrating diversity &amp; belonging</a></li>
              <li><a href="#">Combating discrimination</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Hosting</h4>
            <ul>
              <li><a href="#">Try hosting</a></li>
              <li><a href="#">AirCover: protection for Hosts</a></li>
              <li><a href="#">Explore hosting resources</a></li>
              <li><a href="#">Visit our community forum</a></li>
              <li><a href="#">How to host responsibly</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>About</h4>
            <ul>
              <li><a href="#">Newsroom</a></li>
              <li><a href="#">Learn about new features</a></li>
              <li><a href="#">Letter from our founders</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Investors</a></li>
              <li><a href="#">Airbnb Luxe</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-bottom-left">
            <span>&copy; 2022 Airbnb, Inc.</span>
            <span className="footer-dot">&middot;</span>
            <a href="#">Privacy</a>
            <span className="footer-dot">&middot;</span>
            <a href="#">Terms</a>
            <span className="footer-dot">&middot;</span>
            <a href="#">Sitemap</a>
          </div>
          <div className="footer-bottom-right">
            <button className="footer-locale-btn" type="button">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm5.6 9.6h-2.155c-.1 1.14-.345 2.165-.69 3.025a6.432 6.432 0 002.845-3.025zM8 14.4c.6 0 1.455-1.465 1.74-3.8H6.26C6.545 12.935 7.4 14.4 8 14.4zm-1.74-5.4h3.48c.035-.38.06-.78.06-1.2 0-.42-.025-.82-.06-1.2H6.26c-.035.38-.06.78-.06 1.2 0 .42.025.82.06 1.2zm-3.86.6a6.432 6.432 0 002.845 3.025c-.345-.86-.59-1.885-.69-3.025H2.4zM8 1.6c-.6 0-1.455 1.465-1.74 3.8h3.48C9.455 3.065 8.6 1.6 8 1.6zM2.4 6.4h2.155c.1-1.14.345-2.165.69-3.025A6.432 6.432 0 002.4 6.4zm8.355 0h2.845a6.432 6.432 0 00-2.845-3.025c.345.86.59 1.885.69 3.025zM12.8 8c0-.42-.04-.82-.1-1.2h-2.345c.03.38.045.78.045 1.2 0 .42-.015.82-.045 1.2H12.7c.06-.38.1-.78.1-1.2zM3.2 8c0 .42.04.82.1 1.2h2.345A12.8 12.8 0 015.6 8c0-.42.015-.82.045-1.2H3.3c-.06.38-.1.78-.1 1.2z"/>
              </svg>
              <span>English (US)</span>
            </button>
            <button className="footer-locale-btn" type="button">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8.5 1.5a.75.75 0 00-1.5 0v.75H5.25a.75.75 0 000 1.5H5.3l.09.705c.108.845.282 1.788.58 2.612.142.392.322.772.55 1.108-.35.282-.738.52-1.15.706a.75.75 0 10.6 1.374c.57-.248 1.088-.578 1.53-.97a5.95 5.95 0 001.53.97.75.75 0 10.6-1.374 4.458 4.458 0 01-1.15-.706c.228-.336.408-.716.55-1.108.298-.824.472-1.767.58-2.612l.09-.705h.05a.75.75 0 000-1.5H8.5V1.5zm-.25 3.75H7.2l.055.43c.097.758.248 1.548.493 2.222.062.172.134.337.217.493a4.3 4.3 0 00.217-.493c.245-.674.396-1.464.493-2.222l.055-.43H8.25z"/>
              </svg>
              <span>USD</span>
            </button>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                </svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
