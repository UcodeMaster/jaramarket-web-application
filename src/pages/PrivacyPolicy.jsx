import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CreditCard, UserCheck, Mail, Info } from 'lucide-react';
import SEO from '../components/SEO';

const SECTIONS = [
  { id: 'collect', title: 'Information We Collect' },
  { id: 'use', title: 'How We Use Your Information' },
  { id: 'location', title: 'Location Information' },
  { id: 'security', title: 'Data Security' },
  { id: 'sharing', title: 'How We Share Information' },
  { id: 'rights', title: 'Your Rights' },
  { id: 'contact', title: 'Contact Us' },
];

const PrivacyPolicy = () => {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Highlight the section currently in view in the table of contents
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-120px 0px -65% 0px' },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="legal-page animate-fade">
      <SEO
        title="Privacy Policy"
        description="Learn how JaraMarket collects, uses, and protects your personal information."
      />

      {/* Header */}
      <section className="legal-hero">
        <div className="container legal-hero-inner">
          <span className="section-eyebrow">Legal</span>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-meta">Effective date: May 8, 2026</p>
          <p className="legal-lead">
            Welcome to JaraMarket. Your privacy is important to us. This Privacy Policy explains how
            JaraMarket collects, uses, stores, protects, and shares your information when you use our
            website, mobile applications, vendor platforms, delivery systems, wallet services, and
            related products and services.
          </p>
        </div>
      </section>

      <div className="container legal-body">
        {/* Table of contents */}
        <aside className="legal-toc" aria-label="On this page">
          <p className="legal-toc-label">On this page</p>
          <ol>
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'is-active' : ''}>
                  <span>{String(i + 1).padStart(2, '0')}</span>{s.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="legal-content">
          {/* At a glance */}
          <div className="legal-glance">
            <p className="legal-glance-title">At a glance</p>
            <div className="legal-glance-grid">
              <div><ShieldCheck size={20} /><p>We do not sell your personal information to third parties.</p></div>
              <div><CreditCard size={20} /><p>Your full card details are never stored on our servers.</p></div>
              <div><UserCheck size={20} /><p>You can ask to access, correct or delete your data.</p></div>
            </div>
          </div>

          <p className="legal-agree">
            By using JaraMarket, you agree to the practices described in this Privacy Policy.
          </p>

          <section id="collect" className="legal-section">
            <h2><span>01</span>Information We Collect</h2>
            <p>We collect information to provide efficient grocery, recipe, logistics, payment, and marketplace services.</p>

            <h3>A. Personal Information</h3>
            <ul>
              <li>Full name, Phone number, Email address</li>
              <li>Residential or delivery address</li>
              <li>Profile photograph</li>
              <li>Date of birth &amp; Gender (optional)</li>
              <li>Government-issued identification where required</li>
              <li>Business registration &amp; Bank details for vendors and riders</li>
            </ul>

            <h3>B. Account &amp; Wallet Information</h3>
            <p>When you use the JaraMarket wallet or payment services, we may collect transaction records, payment references, and top-up history.</p>
            <div className="legal-callout">
              <Info size={18} />
              <p>
                <strong>Important:</strong> JaraMarket does not store your full debit/credit card details on its servers.
                Card processing is handled securely by licensed third-party payment processors.
              </p>
            </div>
          </section>

          <section id="use" className="legal-section">
            <h2><span>02</span>How We Use Your Information</h2>
            <ul>
              <li>Create and manage your account</li>
              <li>Process orders and deliveries</li>
              <li>Facilitate wallet transactions</li>
              <li>Match orders with vendors and dispatch riders</li>
              <li>Improve recipe recommendations and personalize meal suggestions</li>
              <li>Provide customer support</li>
              <li>Prevent fraud and comply with legal obligations</li>
            </ul>
          </section>

          <section id="location" className="legal-section">
            <h2><span>03</span>Location Information</h2>
            <p>
              JaraMarket may collect real-time location data to improve delivery accuracy, match nearby vendors and
              dispatch riders, and prevent fraudulent transactions. You may disable location permissions through your
              device settings.
            </p>
          </section>

          <section id="security" className="legal-section">
            <h2><span>04</span>Data Security</h2>
            <p>
              We implement reasonable administrative, technical, and physical safeguards to protect your information,
              including encrypted communications, secure payment gateways, and authentication controls. However, no
              digital platform can guarantee absolute security.
            </p>
          </section>

          <section id="sharing" className="legal-section">
            <h2><span>05</span>How We Share Information</h2>
            <p>We do not sell personal information to third parties. We may share information with:</p>
            <div className="legal-share-grid">
              <div><strong>Vendors &amp; Delivery Partners</strong><p>To fulfill orders and deliveries.</p></div>
              <div><strong>Payment Service Providers</strong><p>To securely process transactions.</p></div>
              <div><strong>Legal Authorities</strong><p>Where required by law or fraud investigation.</p></div>
            </div>
          </section>

          <section id="rights" className="legal-section">
            <h2><span>06</span>Your Rights</h2>
            <p>
              Depending on applicable laws, users may have rights to access, correct, or request deletion of their
              personal data. Requests may be submitted through JaraMarket support channels.
            </p>
          </section>

          <section id="contact" className="legal-section">
            <h2><span>07</span>Contact Us</h2>
            <p>For questions, complaints, or privacy-related requests, contact:</p>
            <div className="legal-contact">
              <span className="legal-contact-icon"><Mail size={20} /></span>
              <div>
                <p className="legal-contact-name">JaraMarket Support Team</p>
                <p>Email: <a href="mailto:support@jaramarket.com.ng">support@jaramarket.com.ng</a></p>
                <p>Website: <a href="https://jaramarket.com.ng">jaramarket.com.ng</a></p>
              </div>
            </div>
          </section>

          <p className="legal-footnote">
            See also our <Link to="/terms">Terms of Service</Link>. Need help? Visit the{' '}
            <Link to="/support">Support Centre</Link>.
          </p>
        </article>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
