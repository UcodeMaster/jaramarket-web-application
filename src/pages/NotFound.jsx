import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, HelpCircle, LifeBuoy, Mail, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const HELPFUL_LINKS = [
  { to: '/faq', icon: <HelpCircle size={20} />, title: 'FAQ', desc: 'Answers to common questions' },
  { to: '/support', icon: <LifeBuoy size={20} />, title: 'Support Centre', desc: 'Get help with an order' },
  { to: '/contact', icon: <Mail size={20} />, title: 'Contact us', desc: 'Send our team a message' },
];

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // React Router stores its own history index; above 0 means there's a page to go back to
  const canGoBack = typeof window !== 'undefined' && (window.history.state?.idx ?? 0) > 0;

  return (
    <div className="nf-page animate-fade">
      <SEO title="404 - Page Not Found" description="The page you're looking for doesn't exist." />

      <section className="nf-hero">
        <div className="container nf-inner">
          <p className="nf-code" aria-hidden="true">404</p>
          <span className="section-eyebrow">Error 404</span>
          <h1 className="nf-title">This page is off the menu.</h1>
          <p className="nf-text">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Check the address,
            or use one of the links below.
          </p>
          <p className="nf-path">
            <span>Requested page</span>
            <code>{location.pathname}</code>
          </p>

          <div className="nf-actions">
            <Link to="/" className="btn-primary sec-btn">
              <Home size={18} /> Back to home
            </Link>
            {canGoBack && (
              <button type="button" className="nf-btn-ghost" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Go back
              </button>
            )}
          </div>

          <div className="nf-links">
            <p className="nf-links-label">Maybe one of these will help</p>
            <div className="nf-links-grid">
              {HELPFUL_LINKS.map((l) => (
                <Link key={l.to} to={l.to} className="nf-link">
                  <span className="nf-link-icon">{l.icon}</span>
                  <span className="nf-link-text">
                    <strong>{l.title}</strong>
                    <small>{l.desc}</small>
                  </span>
                  <ArrowRight size={16} className="nf-link-arrow" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
