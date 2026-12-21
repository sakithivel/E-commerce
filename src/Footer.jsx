import React from 'react';
import { FiClock, FiPhone, FiMail } from 'react-icons/fi';
import './Footer.css';

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3 className="footer-heading">CUSTOMER CARE</h3>

          <div className="contact-item">
            <div className="icon-box">
              <FiClock />
            </div>
            <div className="contact-details">
              <h4>STORE HOURS</h4>
              <p>11:00 - 8:00, Monday - Saturday</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon-box">
              <FiPhone />
            </div>
            <div className="contact-details">
              <h4>CALL US</h4>
              <p>8248011327</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon-box">
              <FiMail />
            </div>
            <div className="contact-details">
              <h4>EMAIL US</h4>
              <p>sakthivel.ts26@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Column 2: Help & Information */}
        <div className="footer-column">
          <h3 className="footer-heading">HELP & INFORMATION</h3>
          <ul className="footer-links">
            <li><button onClick={() => onNavigate?.('terms')}>Terms & Conditions</button></li>
            <li><button onClick={() => onNavigate?.('privacy')}>Privacy Policy</button></li>
            <li><button onClick={() => onNavigate?.('faq')}>Frequently Asked Questions</button></li>
            <li><button onClick={() => onNavigate?.('support')}>Support</button></li>
            <li><button onClick={() => onNavigate?.('contact')}>Contact us</button></li>
          </ul>
        </div>

        {/* Column 3: Stay Connected */}
        <div className="footer-column">
          <h3 className="footer-heading">STAY CONNECTED</h3>
          <p className="connected-text">Follow us on social media and stay up to date.</p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">
        <p>© 2026 shoppingzone. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
