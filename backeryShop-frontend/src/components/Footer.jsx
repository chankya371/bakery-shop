import "../styles/Footer.css";
import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left */}

        <div className="footer-left">

          <h2>BakeryShop</h2>

          <p>
            Freshly baked cakes, pastries & breads
            made with love every day.
          </p>

        </div>

        {/* Center */}

        <div className="footer-center">

          <div className="contact-item">
            <FiMapPin />
            <span>New Delhi, India</span>
          </div>

          <div className="contact-item">
            <FiPhone />
            <span>+91 98765 43210</span>
          </div>

          <div className="contact-item">
            <FiMail />
            <span>bakeryshop@gmail.com</span>
          </div>

        </div>

        {/* Right */}

        <div className="footer-right">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <Link to="/instagram">
              <FiInstagram />
            </Link>

            <Link to="/facebook">
              <FiFacebook />
            </Link>

            <Link to="/twitter">
              <FiTwitter />
            </Link>

          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 BakeryShop. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;