import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Plus, Mail, Phone, MessageSquare, X } from 'lucide-react';
import SEO from '../components/SEO';

const CATEGORIES = [
  { id: 'all', label: 'All questions' },
  { id: 'start', label: 'Getting started' },
  { id: 'delivery', label: 'Orders & delivery' },
  { id: 'payments', label: 'Payments & refunds' },
  { id: 'more', label: 'Vendors & services' },
];

const FAQS = [
  {
    category: 'start',
    question: 'What is JaraMarket?',
    answer: "JaraMarket is Africa's first food recipe marketplace that connects customers with trusted local vendors to source fresh ingredients for their favorite recipes. We combine recipe intelligence, vendor optimization, logistics, and payments into one seamless experience.",
  },
  {
    category: 'start',
    question: 'How does JaraMarket work?',
    answer: 'Our process is simple: 1) Choose a recipe from our extensive collection, 2) We source all ingredients from trusted local vendors, 3) Ingredients are packaged hygienically and delivered to your doorstep via our logistics network. You cook, we handle the rest!',
  },
  {
    category: 'start',
    question: 'What types of meals and recipes are available?',
    answer: 'We offer a wide variety of African and continental meals including traditional Nigerian dishes, continental cuisine, keto meals, vegan options, stews, soups, grilled foods, baking ingredients, and much more. Our recipe database is constantly expanding with new additions.',
  },
  {
    category: 'start',
    question: 'How do you ensure ingredient quality and freshness?',
    answer: 'We partner only with verified local vendors who meet our strict quality standards. All ingredients are sourced fresh daily, packaged hygienically, and delivered through our temperature-controlled logistics network to ensure maximum freshness upon arrival.',
  },
  {
    category: 'delivery',
    question: 'What areas do you deliver to?',
    answer: 'We currently serve major cities across Nigeria including Lagos, Abuja, Port Harcourt, and other metropolitan areas. Our delivery network is continuously expanding to reach more communities. Check our website or app for the most current service areas.',
  },
  {
    category: 'delivery',
    question: 'How long does delivery take?',
    answer: 'Your ingredients can be delivered to your doorstep in as little as 50 minutes after order confirmation. Exact timing depends on your location and the size of your order. We also offer scheduled delivery options for added convenience.',
  },
  {
    category: 'delivery',
    question: 'Is there a minimum order requirement?',
    answer: 'No, there is no minimum order requirement. You can order ingredients for a single recipe or multiple meals based on your needs. We cater to both individual households and larger family orders.',
  },
  {
    category: 'payments',
    question: 'What payment methods do you accept?',
    answer: 'We accept multiple secure payment methods including credit/debit cards (Visa, Mastercard, Verve), bank transfers, and mobile money options. All transactions are processed through our secure payment gateway with encryption protection.',
  },
  {
    category: 'payments',
    question: 'What is your return and refund policy?',
    answer: "We stand behind the quality of our ingredients. If you receive items that don't meet our quality standards, please contact us within 24 hours of delivery with photos and we'll arrange a replacement or refund. Please refer to our detailed Refund Policy on the website for specific terms.",
  },
  {
    category: 'more',
    question: 'How can I become a vendor on JaraMarket?',
    answer: 'We welcome local vendors, farmers markets, and food suppliers to join our platform. Interested vendors can apply through our vendor portal on the website or contact our vendor relations team at vendors@jaramarket.com for more information about requirements and benefits.',
  },
  {
    category: 'more',
    question: 'Do you offer meal planning services?',
    answer: 'Not yet, but it is coming soon! Meal Predictor, our AI-powered meal planning service, will create personalized meal plans based on your dietary preferences, health goals, and taste preferences, and generate shopping lists so you can order the ingredients directly through our platform.',
  },
  {
    category: 'more',
    question: 'How can I contact customer support?',
    answer: 'Our customer support team is available 24/7 to assist you. You can reach us via email at support@jaramarket.com, phone at +234 9045510092, or through the contact form on our Contact Us page. We strive to respond to all inquiries within 2 hours.',
  },
];

const FAQ = () => {
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic');
  const [category, setCategory] = useState(
    CATEGORIES.some((c) => c.id === initialTopic) ? initialTopic : 'all',
  );
  const [query, setQuery] = useState('');
  const [openQuestion, setOpenQuestion] = useState(
    (FAQS.find((f) => category === 'all' || f.category === category) || FAQS[0]).question,
  );

  const counts = useMemo(() => {
    const c = { all: FAQS.length };
    FAQS.forEach((f) => { c[f.category] = (c[f.category] || 0) + 1; });
    return c;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((f) =>
      (category === 'all' || f.category === category)
      && (!q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)));
  }, [category, query]);

  const toggle = (question) => setOpenQuestion((cur) => (cur === question ? null : question));

  return (
    <div className="faq-page animate-fade">
      <SEO title="FAQ - Frequently Asked Questions" />

      {/* Header */}
      <section className="faq-hero">
        <div className="container faq-hero-inner">
          <span className="section-eyebrow">Help Centre</span>
          <h1 className="faq-title">
            Frequently asked <span className="gradient-text">questions</span>
          </h1>
          <p className="faq-lead">
            Everything you need to know about recipes, ingredient sourcing, delivery and payments on JaraMarket.
          </p>

          <label className="faq-search">
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search questions, e.g. delivery, refund, vendor"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search frequently asked questions"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={18} />
              </button>
            )}
          </label>
        </div>
      </section>

      {/* Body */}
      <section className="container faq-body">
        <aside className="faq-sidebar">
          <p className="faq-sidebar-label">Browse by topic</p>
          <div className="faq-cats" role="tablist" aria-label="FAQ topics">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={category === c.id}
                className={`faq-cat${category === c.id ? ' is-active' : ''}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
                <span className="faq-cat-count">{counts[c.id] || 0}</span>
              </button>
            ))}
          </div>

          <div className="faq-help-card">
            <span className="faq-help-icon"><MessageSquare size={20} /></span>
            <p className="faq-help-title">Can&apos;t find an answer?</p>
            <p className="faq-help-text">Our support team is happy to help with anything else.</p>
            <Link to="/contact" className="faq-help-link">Contact support →</Link>
          </div>
        </aside>

        <div className="faq-list">
          {results.length === 0 ? (
            <div className="faq-empty">
              <p className="faq-empty-title">No questions match &ldquo;{query}&rdquo;</p>
              <p>Try a different word, or <Link to="/contact">ask our team directly</Link>.</p>
            </div>
          ) : (
            results.map((item, i) => {
              const isOpen = openQuestion === item.question;
              const id = `faq-${FAQS.indexOf(item)}`;
              return (
                <div key={item.question} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={isOpen}
                      aria-controls={`${id}-panel`}
                      id={`${id}-btn`}
                      onClick={() => toggle(item.question)}
                    >
                      <span className="faq-q-num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="faq-q-text">{item.question}</span>
                      <span className="faq-q-icon" aria-hidden="true"><Plus size={18} /></span>
                    </button>
                  </h3>
                  <div
                    id={`${id}-panel`}
                    role="region"
                    aria-labelledby={`${id}-btn`}
                    className="faq-a"
                  >
                    <div className="faq-a-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Support band */}
      <section className="container faq-support-wrap">
        <div className="faq-support">
          <div>
            <h2 className="faq-support-title">Still need help?</h2>
            <p className="faq-support-text">
              If you didn&apos;t find the answer to your question, our support team is here to help.
            </p>
          </div>
          <div className="faq-support-actions">
            <a href="mailto:support@jaramarket.com" className="btn-primary sec-btn">
              <Mail size={18} /> Email Support
            </a>
            <a href="tel:+2349045510092" className="faq-support-ghost">
              <Phone size={18} /> Call Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
