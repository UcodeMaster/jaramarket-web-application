import { Link } from 'react-router-dom';
import { Facebook, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import logo from '../assets/JARA-MARKET-02_1.png';

const APP_STORE_URL = 'https://apps.apple.com/ng/iphone/search?term=jaramarket';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.jaramarket.customer';

const AppleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.05,20.28c-0.96,1.39-1.96,2.77-3.48,2.79c-1.49,0.02-1.97-0.89-3.68-0.89c-1.71,0-2.24,0.87-3.66,0.92 c-1.47,0.05-2.61-1.51-3.58-2.9c-1.98-2.85-3.49-8.05-1.46-11.58c1.01-1.75,2.81-2.86,4.78-2.89c1.5-0.02,2.91,1.01,3.83,1.01 c0.92,0,2.65-1.24,4.45-1.05c0.75,0.03,2.86,0.3,4.22,2.3c-0.11,0.07-2.52,1.47-2.5,4.39c0.02,3.48,3.03,4.64,3.07,4.66 C19.01,17.06,18.01,18.89,17.05,20.28z M12.04,5.19c-0.03-2.5,2.06-4.63,4.52-4.69c0.23,2.78-2.57,4.99-4.52,4.69V5.19z" />
  </svg>
);

const PlayIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3.6 1.8c-.36.37-.6.94-.6 1.68v17.04c0 .74.24 1.31.6 1.68l.08.08L13.2 12.8v-.22L3.68 1.72l-.08.08z" opacity=".9" />
    <path d="M16.4 16l-3.2-3.2v-.22l3.2-3.2.07.04 3.79 2.15c1.08.62 1.08 1.62 0 2.24l-3.79 2.15-.07.04z" />
    <path d="M16.47 15.96L13.2 12.69 3.6 22.28c.36.38.94.42 1.6.05l11.27-6.37" opacity=".75" />
    <path d="M16.47 9.42L5.2 3.05c-.66-.37-1.24-.33-1.6.05l9.6 9.59 3.27-3.27z" opacity=".6" />
  </svg>
);

const linkGroups = [
  {
    title: 'Company',
    links: [
      { to: '/', label: 'Home' },
      { to: '/contact', label: 'Contact Us' },
      { to: '/contact', label: 'Partner With Us' },
    ],
  },
  {
    title: 'Help',
    links: [
      { to: '/support', label: 'Support' },
      { to: '/faq', label: 'FAQ' },
      { to: '/privacy', label: 'Privacy Policy' },
      { to: '/terms', label: 'Terms of Service' },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        {/* App download band */}
        <div className="footer-app">
          <div>
            <p className="footer-app-title">Take a rest while we do the rest.</p>
            <p className="footer-app-text">
              Discover recipes, order ingredients and get them delivered in minutes. Download the JaraMarket app.
            </p>
          </div>
          <div className="footer-stores">
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="footer-store">
              <AppleIcon />
              <span>
                <small>Download on the</small>
                App Store
              </span>
            </a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="footer-store">
              <PlayIcon />
              <span>
                <small>Get it on</small>
                Google Play
              </span>
            </a>
          </div>
        </div>

        {/* Main grid */}
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="JaraMarket home">
              <img src={logo} alt="JaraMarket" className="footer-logo" />
            </Link>
            <p className="footer-tagline">
              A technology-enabled recipe and ingredient marketplace connecting households and
              businesses with trusted local vendors.
            </p>
            <div className="footer-social">
              <a
                href="https://www.facebook.com/JaramarketRecipeShopping"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JaraMarket on Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h4 className="footer-heading">{group.title}</h4>
              <ul className="footer-links">
                {group.links.map((l) => (
                  <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h4 className="footer-heading">Get in Touch</h4>
            <ul className="footer-contact">
              <li>
                <Mail size={16} />
                <a href="mailto:info@jaramarket.com.ng">info@jaramarket.com.ng</a>
              </li>
              <li>
                <Phone size={16} />
                <span>
                  <a href="tel:+2349045510092">+234 904 551 0092</a>
                  <a href="tel:+2348088884983">+234 808 888 4983</a>
                </span>
              </li>
              <li>
                <MapPin size={16} />
                <span>Akwa Ibom, Nigeria</span>
              </li>
            </ul>
            <Link to="/contact" className="footer-cta-link">
              Send us a message <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>&copy; {year} JaraMarket. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/support">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
