import { Link, useLocation } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

const NotFound = () => {
  const location = useLocation();

  return (
    <>
      <SEO title="404 - Page Not Found" description="The page you're looking for doesn't exist." />
      <style>{`
        @keyframes floatDot {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.15; }
          50% { transform: translateY(-30px) scale(1.2); opacity: 0.3; }
        }
        .nf-dot { position: absolute; border-radius: 50%; animation: floatDot 6s ease-in-out infinite; }
        .nf-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(255,159,0,0.3); }
        .nf-btn-outline:hover { background: rgba(255,159,0,0.08); border-color: var(--primary); color: var(--primary); }
      `}</style>
      <div style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '60px 24px',
      }}>
        {/* Decorative floating dots */}
        <div className="nf-dot" style={{ width: 300, height: 300, top: '10%', left: '-5%', background: 'var(--primary)', opacity: 0.06, animationDelay: '0s' }} />
        <div className="nf-dot" style={{ width: 200, height: 200, bottom: '15%', right: '-3%', background: 'var(--secondary)', opacity: 0.06, animationDelay: '2s' }} />
        <div className="nf-dot" style={{ width: 120, height: 120, top: '30%', right: '15%', background: 'var(--accent)', opacity: 0.05, animationDelay: '4s' }} />

        <div style={{ textAlign: 'center', maxWidth: 560, position: 'relative', zIndex: 1 }}>
          {/* Large 404 */}
          <div style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(100px, 18vw, 160px)',
            fontWeight: 800,
            lineHeight: 1,
            marginBottom: '16px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            404
          </div>

          {/* Heading */}
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '28px',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '16px',
          }}>
            Page Not Found
          </h1>

          {/* Description */}
          <p style={{
            fontSize: '15px',
            lineHeight: 1.7,
            color: 'var(--text-secondary)',
            maxWidth: 420,
            margin: '0 auto 40px',
          }}>
            The page you're looking for doesn't exist or has been moved.
            Check the URL or head back to the homepage.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="nf-btn-primary btn-primary" style={{
              padding: '14px 32px',
              borderRadius: '12px',
              fontWeight: 600,
              fontSize: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
              transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
            }}>
              <Home size={18} /> Go Home
            </Link>
            {location.state?.from?.pathname && location.state.from.pathname !== '/' && (
              <Link to={location.state.from.pathname} className="nf-btn-outline" style={{
                padding: '14px 32px',
                borderRadius: '12px',
                fontWeight: 600,
                fontSize: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
                border: '1px solid var(--card-border)',
                color: 'var(--text-primary)',
                background: 'var(--card-bg)',
                transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
              }}>
                <ArrowLeft size={18} /> Go Back
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
