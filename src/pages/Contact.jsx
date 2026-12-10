import { useState } from 'react';
import { Send, Mail, Phone, MapPin, Loader2, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import SEO from '../components/SEO';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };
const CONTACT_EMAIL = 'info@jaramarket.com.ng';

const SUBJECTS = [
  'General enquiry',
  'Order support',
  'Become a vendor',
  'Jara Corporate (B2B supply)',
  'Partnership & investment',
  'Other',
];

const CONTACT_METHODS = [
  {
    icon: <Phone size={20} />,
    label: 'Call us',
    lines: [
      { text: '+234 904 551 0092', href: 'tel:+2349045510092' },
      { text: '+234 808 888 4983', href: 'tel:+2348088884983' },
    ],
  },
  {
    icon: <Mail size={20} />,
    label: 'Email us',
    lines: [{ text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }],
  },
  {
    icon: <MapPin size={20} />,
    label: 'Visit our office',
    lines: [{ text: '29 Nepa Line, Uyo, Akwa Ibom, Nigeria' }],
  },
];

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Submit form data to PHP API
    let response;
    try {
      response = await fetch('https://jaramarket.com.ng/php/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      // The request never reached the server
      console.error('Contact form request failed:', err);
      setLoading(false);
      setError('Network error. Please check your connection and try again.');
      return;
    }

    let data = null;
    try {
      data = await response.json();
    } catch {
      // The server answered with something other than JSON
    }

    setLoading(false);
    if (response.ok && data?.success) {
      setSubmitted(true);
      setFormData(EMPTY_FORM);
    } else if (data?.message) {
      setError(data.message);
    } else {
      console.error('Contact form: unexpected response', response.status);
      setError(`We couldn't send your message right now. Please try again later or email ${CONTACT_EMAIL}.`);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
    setFormData(EMPTY_FORM);
  };

  return (
    <div className="contact-page animate-fade">
      <SEO title="Contact Us" />

      {/* Header */}
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <span className="section-eyebrow">Contact Us</span>
          <h1 className="contact-title">
            We&apos;d love to <span className="gradient-text">hear from you.</span>
          </h1>
          <p className="contact-lead">
            Questions about an order, becoming a vendor or partnering with JaraMarket? Send us a
            message and our team will get back to you.
          </p>
        </div>
      </section>

      {/* Form + details */}
      <section className="container contact-body">
        <div className="contact-form-card">
          {submitted ? (
            <div className="contact-success" role="status">
              <span className="contact-success-icon"><CheckCircle size={32} /></span>
              <h2>Message sent!</h2>
              <p>Thank you for contacting us. Your message has been sent to our team.</p>
              <button type="button" onClick={handleReset} className="btn-primary sec-btn">
                Send another message
              </button>
            </div>
          ) : (
            <>
              <h2 className="contact-form-title">Send us a message</h2>
              <p className="contact-form-sub">Fill in the form and we&apos;ll respond by email.</p>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-row">
                  <div className="contact-field">
                    <label htmlFor="c-name">Full name</label>
                    <input
                      id="c-name"
                      type="text"
                      name="name"
                      placeholder="e.g. Ada Okon"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="c-email">Email address</label>
                    <input
                      id="c-email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="c-subject">What&apos;s this about?</label>
                  <select
                    id="c-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Choose a topic</option>
                    {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="c-message">Message</label>
                  <textarea
                    id="c-message"
                    name="message"
                    placeholder="Tell us how we can help…"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                  />
                </div>

                {error && (
                  <p className="contact-error" role="alert">
                    <AlertCircle size={18} /> {error}
                  </p>
                )}

                <button type="submit" className="btn-primary contact-submit" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="spin" size={20} /> Sending…</>
                  ) : (
                    <>Send message <Send size={18} /></>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        <aside className="contact-info">
          {CONTACT_METHODS.map((m) => (
            <div key={m.label} className="contact-method">
              <span className="contact-method-icon">{m.icon}</span>
              <div>
                <p className="contact-method-label">{m.label}</p>
                {m.lines.map((line) => (
                  line.href
                    ? <a key={line.text} href={line.href} className="contact-method-value">{line.text}</a>
                    : <p key={line.text} className="contact-method-value">{line.text}</p>
                ))}
              </div>
            </div>
          ))}

          <div className="contact-note">
            <Clock size={18} />
            <p>We read every message and reply as soon as we can.</p>
          </div>
        </aside>
      </section>

      {/* Map */}
      <section className="container contact-map-wrap">
        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps?q=29+Nepa+line+Uyo+Nigeria&output=embed&z=15"
            width="100%"
            height="380"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="JaraMarket office location"
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;
