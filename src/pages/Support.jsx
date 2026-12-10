import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail, Phone, HelpCircle, Send, CheckCircle, ArrowRight,
  Truck, CreditCard, Users, BookOpen, Clock, Loader2, AlertCircle,
} from 'lucide-react';
import SEO from '../components/SEO';

const SUPPORT_EMAIL = 'support@jaramarket.com.ng';
const SEND_URL = 'https://jaramarket.com.ng/php/contact.php';
const EMPTY_FORM = { name: '', email: '', topic: '', order: '', subject: '', message: '' };

const QUICK_HELP = [
  {
    icon: <HelpCircle size={22} />,
    title: 'Browse the FAQ',
    desc: 'Quick answers about orders, delivery, payments and more.',
    to: '/faq',
    cta: 'Read the FAQ',
  },
  {
    icon: <Phone size={22} />,
    title: 'Call support',
    desc: 'Speak with a support specialist on +234 904 551 0092.',
    href: 'tel:+2349045510092',
    cta: 'Call now',
  },
  {
    icon: <Mail size={22} />,
    title: 'Email support',
    desc: `Write to ${SUPPORT_EMAIL} for detailed enquiries.`,
    href: `mailto:${SUPPORT_EMAIL}`,
    cta: 'Send an email',
  },
];

const TOPICS = [
  { icon: <BookOpen size={20} />, title: 'Getting started', desc: 'What JaraMarket is and who it serves', topic: 'start' },
  { icon: <Truck size={20} />, title: 'Orders & delivery', desc: 'Delivery times, tracking and ordering for others', topic: 'delivery' },
  { icon: <CreditCard size={20} />, title: 'Payments & pricing', desc: 'Costs, charges and paying safely', topic: 'payments' },
  { icon: <Users size={20} />, title: 'Quality & support', desc: 'Fresh ingredients, cancellations and becoming a vendor', topic: 'quality' },
];

const TICKET_TOPICS = ['Order issue', 'Delivery', 'Payment or refund', 'Account or app', 'Vendor enquiry', 'Other'];

const Support = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    let response;
    try {
      response = await fetch(SEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'support', ...formData }),
      });
    } catch (err) {
      // The request never reached the server
      console.error('Support request failed:', err);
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
      console.error('Support request: unexpected response', response.status);
      setError(`We couldn't send your request right now. Please try again later or email ${SUPPORT_EMAIL}.`);
    }
  };

  return (
    <div className="support-page animate-fade">
      <SEO title="Support Center" />

      {/* Header */}
      <section className="support-hero">
        <div className="container support-hero-inner">
          <span className="section-eyebrow">Support Centre</span>
          <h1 className="support-title">
            How can we <span className="gradient-text">help?</span>
          </h1>
          <p className="support-lead">
            Our support team is available 24/7 to make sure your JaraMarket experience is smooth,
            from choosing a recipe to the moment your order arrives.
          </p>
        </div>
      </section>

      {/* Quick help */}
      <section className="container support-quick">
        {QUICK_HELP.map((q) => {
          const inner = (
            <>
              <span className="support-quick-icon">{q.icon}</span>
              <h2 className="support-quick-title">{q.title}</h2>
              <p className="support-quick-desc">{q.desc}</p>
              <span className="support-quick-cta">{q.cta} <ArrowRight size={16} /></span>
            </>
          );
          return q.to
            ? <Link key={q.title} to={q.to} className="support-quick-card">{inner}</Link>
            : <a key={q.title} href={q.href} className="support-quick-card">{inner}</a>;
        })}
      </section>

      {/* Topics */}
      <section className="container support-topics">
        <div className="support-section-head">
          <h2 className="support-h2">Popular help topics</h2>
          <Link to="/faq" className="support-link">View all FAQs <ArrowRight size={16} /></Link>
        </div>
        <div className="support-topic-grid">
          {TOPICS.map((t) => (
            <Link key={t.title} to={`/faq?topic=${t.topic}`} className="support-topic">
              <span className="support-topic-icon">{t.icon}</span>
              <div>
                <p className="support-topic-title">{t.title}</p>
                <p className="support-topic-desc">{t.desc}</p>
              </div>
              <ArrowRight size={18} className="support-topic-arrow" />
            </Link>
          ))}
        </div>
      </section>

      {/* Ticket */}
      <section className="container support-ticket">
        <div className="support-ticket-card">
          {submitted ? (
            <div className="support-success" role="status">
              <span className="support-success-icon"><CheckCircle size={32} /></span>
              <h2>Request received</h2>
              <p>
                Thank you. Your request has been sent to our support team, and we&apos;ll reply
                to the email address you gave us.
              </p>
              <button type="button" onClick={() => setSubmitted(false)} className="btn-primary sec-btn">
                Start another request
              </button>
            </div>
          ) : (
            <>
              <h2 className="support-h2">Submit a request</h2>
              <p className="support-form-sub">
                Tell us what&apos;s wrong and our support team will reply by email.
              </p>
              <form onSubmit={handleSubmit} className="support-form">
                <div className="support-row">
                  <div className="contact-field">
                    <label htmlFor="s-name">Full name</label>
                    <input id="s-name" name="name" type="text" placeholder="e.g. Ada Okon" value={formData.name} onChange={handleChange} autoComplete="name" required />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="s-email">Email address</label>
                    <input id="s-email" name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} autoComplete="email" required />
                  </div>
                </div>
                <div className="support-row">
                  <div className="contact-field">
                    <label htmlFor="s-topic">Topic</label>
                    <select id="s-topic" name="topic" value={formData.topic} onChange={handleChange} required>
                      <option value="" disabled>Choose a topic</option>
                      {TICKET_TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="s-order">Order number <span className="support-optional">(optional)</span></label>
                    <input id="s-order" name="order" type="text" placeholder="e.g. JM-10234" value={formData.order} onChange={handleChange} />
                  </div>
                </div>
                <div className="contact-field">
                  <label htmlFor="s-subject">Subject</label>
                  <input id="s-subject" name="subject" type="text" placeholder="What do you need help with?" value={formData.subject} onChange={handleChange} required />
                </div>
                <div className="contact-field">
                  <label htmlFor="s-message">Describe the issue</label>
                  <textarea id="s-message" name="message" rows={6} placeholder="Please include as much detail as you can…" value={formData.message} onChange={handleChange} required />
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
                    <>Send request <Send size={18} /></>
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        <aside className="support-aside">
          <h3 className="support-aside-title">Before you write</h3>
          <ul className="support-tips">
            <li><CheckCircle size={18} /> Include your order number if your request is about an order.</li>
            <li><CheckCircle size={18} /> For quality issues, contact us within 24 hours of delivery and attach photos.</li>
            <li><CheckCircle size={18} /> Use the email address linked to your JaraMarket account.</li>
          </ul>
          <div className="support-aside-note">
            <Clock size={18} />
            <p>Need it sorted fast? Calling <a href="tel:+2349045510092">+234 904 551 0092</a> is the quickest way to reach us.</p>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Support;
