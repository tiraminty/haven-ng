import { Link, NavLink } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cta">
        <span>YOUR NEXT CHAPTER STARTS HERE</span>
        <h2>
          Let's Find Your <span>Place.</span>
        </h2>
        <Link to="/properties#all-properties">Start Your Search</Link>
      </div>

      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            HAVEN NG
          </Link>
          <p>Discover exceptional properties. Find a place to call yours.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/properties#all-properties">
            Properties
          </NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        <div className="footer-links footer-explore">
          <h3>Explore</h3>
          <Link to="/properties#all-properties">Houses</Link>
          <Link to="/properties#all-properties">Apartments</Link>
          <Link to="/properties#all-properties">Luxury Homes</Link>
          <Link to="/#popular-locations">Prime Locations</Link>
        </div>

        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Lagos, Nigeria</p>
          <p>hello@havenng.com</p>
          <p>+234 800 000 0000</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Haven NG. All rights reserved.</p>
        <p>Designed for exceptional living.</p>
      </div>
    </footer>
  );
}

export default Footer;
