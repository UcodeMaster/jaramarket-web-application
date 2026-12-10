import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Wallet, Scale, Mail, Info } from 'lucide-react';
import SEO from '../components/SEO';

const SECTIONS = [
  { id: 'eligibility', title: 'Eligibility' },
  { id: 'services', title: 'Services Provided' },
  { id: 'accounts', title: 'User Accounts' },
  { id: 'orders', title: 'Orders & Deliveries' },
  { id: 'payments', title: 'Wallet & Payments' },
  { id: 'ip', title: 'Intellectual Property' },
  { id: 'liability', title: 'Limitation of Liability' },
  { id: 'law', title: 'Governing Law' },
  { id: 'contact', title: 'Contact Information' },
];

const TermsOfService = () => {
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
        title="Terms of Service"
        description="Read the terms and conditions for using JaraMarket services."
      />

      {/* Header */}
      <section className="legal-hero">
        <div className="container legal-hero-inner">
          <span className="section-eyebrow">Legal</span>
          <h1 className="legal-title">Terms of Service</h1>
          <p className="legal-meta">Effective date: May 8, 2026</p>
          <p className="legal-lead">
            Welcome to JaraMarket. By accessing or using our website, mobile applications, wallet
            services, vendor systems, delivery network, or related services, you agree to comply with
            these Terms of Service.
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
              <div><Clock size={20} /><p>Delivery timelines are estimates and may vary.</p></div>
              <div><Wallet size={20} /><p>Wallet balances can only be used within JaraMarket services.</p></div>
              <div><Scale size={20} /><p>These Terms are governed by the laws of Nigeria.</p></div>
            </div>
          </div>

          <p className="legal-agree">
            If you do not agree with these terms, please do not use the platform.
          </p>

          <section id="eligibility" className="legal-section">
            <h2><span>01</span>Eligibility</h2>
            <p>
              You must be legally capable of entering into binding agreements under applicable laws to use JaraMarket
              services. By using the platform, you confirm that the information you provide is accurate, you will use
              the platform lawfully, and you are responsible for activities under your account.
            </p>
          </section>

          <section id="services" className="legal-section">
            <h2><span>02</span>Services Provided</h2>
            <p>JaraMarket provides:</p>
            <ul>
              <li>Recipe and grocery marketplace services</li>
              <li>Ingredient sourcing and delivery</li>
              <li>Vendor marketplace access</li>
              <li>Wallet and payment support</li>
              <li>Dispatch and logistics coordination</li>
            </ul>
          </section>

          <section id="accounts" className="legal-section">
            <h2><span>03</span>User Accounts</h2>
            <p>
              Users are responsible for maintaining account confidentiality and all activities conducted through their
              account. JaraMarket reserves the right to suspend or terminate accounts involved in fraud, abuse, or
              violation of these Terms.
            </p>
          </section>

          <section id="orders" className="legal-section">
            <h2><span>04</span>Orders &amp; Deliveries</h2>
            <p>
              Orders are subject to vendor availability. Delivery timelines are estimates and may vary. Users must
              provide accurate delivery information. Failed deliveries caused by incorrect information may attract
              additional charges.
            </p>
          </section>

          <section id="payments" className="legal-section">
            <h2><span>05</span>Wallet &amp; Payments</h2>
            <p>
              Wallet balances may only be used within approved JaraMarket services. Users are responsible for
              verifying transactions. JaraMarket does not store full debit or credit card details on its servers.
            </p>
          </section>

          <section id="ip" className="legal-section">
            <h2><span>06</span>Intellectual Property</h2>
            <p>
              All platform content including logos, branding, software, designs, recipes, and graphics remain the
              property of JaraMarket or its licensors and may not be copied or distributed without permission.
            </p>
          </section>

          <section id="liability" className="legal-section">
            <h2><span>07</span>Limitation of Liability</h2>
            <div className="legal-callout">
              <Info size={18} />
              <p>
                To the maximum extent permitted by law, JaraMarket shall not be liable for indirect damages, delivery
                delays, vendor stock shortages, or third-party payment failures. Services are provided on an
                &ldquo;as available&rdquo; basis.
              </p>
            </div>
          </section>

          <section id="law" className="legal-section">
            <h2><span>08</span>Governing Law</h2>
            <p>These Terms shall be governed by the laws of the Federal Republic of Nigeria.</p>
          </section>

          <section id="contact" className="legal-section">
            <h2><span>09</span>Contact Information</h2>
            <p>For support or legal inquiries:</p>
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
            See also our <Link to="/privacy">Privacy Policy</Link>. Need help? Visit the{' '}
            <Link to="/support">Support Centre</Link>.
          </p>
        </article>
      </div>
    </div>
  );
};

export default TermsOfService;
