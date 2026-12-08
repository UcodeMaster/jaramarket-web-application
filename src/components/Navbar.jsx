import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import logo from '../assets/JARA-MARKET-01_1.png';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/faq', label: 'FAQ' },
  { to: '/support', label: 'Support' },
  { to: '/contact', label: 'Contact' },
];

const APP_STORE_URL = 'https://apps.apple.com/ng/iphone/search?term=jaramarket';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.jaramarket.customer';

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(location.pathname);

  // Close the mobile menu whenever the route changes
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setOpen(false);
  }

  const isIOS = typeof navigator !== 'undefined'
    && /iPad|iPhone|iPod/.test(navigator.userAgent || '');
  const appUrl = isIOS ? APP_STORE_URL : PLAY_STORE_URL;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const linkClass = ({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`;

  return (
    <>
      <header className={`site-nav${scrolled || open ? ' is-scrolled' : ''}`}>
        <div className="container site-nav-inner">
          <Link to="/" className="site-nav-logo" aria-label="JaraMarket home">
            <img src={logo} alt="JaraMarket" />
          </Link>
  
          <nav className="site-nav-links" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>
  
          <div className="site-nav-actions">
            <a href={appUrl} target="_blank" rel="noopener noreferrer" className="btn-primary site-nav-cta">
              Get the App <ArrowRight size={16} />
            </a>
            <button
              type="button"
              className="site-nav-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} hidden={!open}>
        <nav className="container mobile-menu-inner" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
              <ArrowRight size={18} />
            </NavLink>
          ))}
          <a href={appUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mobile-menu-cta">
            Get the App <ArrowRight size={18} />
          </a>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
