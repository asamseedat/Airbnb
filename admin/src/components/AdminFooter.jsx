import './AdminFooter.css';

const AdminFooter = () => {
  return (
    <footer className="admin-footer">
      <div className="admin-footer-container">
        <div className="admin-footer-column">
          <h4 className="admin-footer-heading">Support</h4>
          <ul className="admin-footer-links">
            <li><a href="#">Help Centre</a></li>
            <li><a href="#">AirCover</a></li>
            <li><a href="#">Anti-discrimination</a></li>
            <li><a href="#">Disability support</a></li>
            <li><a href="#">Cancellation options</a></li>
            <li><a href="#">Report neighbourhood concern</a></li>
          </ul>
        </div>
        <div className="admin-footer-column">
          <h4 className="admin-footer-heading">Community</h4>
          <ul className="admin-footer-links">
            <li><a href="#">Airbnb.org: disaster relief</a></li>
            <li><a href="#">Combating discrimination</a></li>
          </ul>
        </div>
        <div className="admin-footer-column">
          <h4 className="admin-footer-heading">Hosting</h4>
          <ul className="admin-footer-links">
            <li><a href="#">Airbnb your home</a></li>
            <li><a href="#">AirCover for Hosts</a></li>
            <li><a href="#">Hosting resources</a></li>
            <li><a href="#">Community forum</a></li>
            <li><a href="#">Hosting responsibly</a></li>
            <li><a href="#">Airbnb-friendly apartments</a></li>
          </ul>
        </div>
        <div className="admin-footer-column">
          <h4 className="admin-footer-heading">About</h4>
          <ul className="admin-footer-links">
            <li><a href="#">Newsroom</a></li>
            <li><a href="#">New features</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Investors</a></li>
            <li><a href="#">Gift cards</a></li>
          </ul>
        </div>
      </div>
      <div className="admin-footer-bottom">
        <span>&copy; 2026 Airbnb, Inc. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default AdminFooter;
