import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Plus, Mail, Phone, MessageSquare, X } from 'lucide-react';
import SEO from '../components/SEO';

const CATEGORIES = [
  { id: 'all', label: 'All questions' },
  { id: 'start', label: 'General information' },
  { id: 'ordering', label: 'Ordering & shopping' },
  { id: 'delivery', label: 'Delivery & fulfilment' },
  { id: 'business', label: 'Chefs & food businesses' },
  { id: 'payments', label: 'Payments & pricing' },
  { id: 'quality', label: 'Quality & support' },
  { id: 'convenience', label: 'Convenience' },
  { id: 'corporate', label: 'JaraMarket Corporate' },
];

// An answer is a list of blocks: a string is a paragraph,
// { ul: [...] } is a bulleted list and { ol: [...] } is a numbered list.
const FAQS = [
  // Section 1: General information
  {
    category: 'start',
    question: 'What is JaraMarket?',
    answer: ['JaraMarket is a recipe-based food ingredient marketplace that connects customers to market vendors. We help you decide what to cook, identify the ingredients you need, source them and have them delivered to your doorstep.'],
  },
  {
    category: 'start',
    question: 'What makes JaraMarket different from other grocery delivery platforms?',
    answer: ['Most grocery platforms expect you to know exactly what you want to buy. JaraMarket goes a step further by helping you decide what to cook, discover recipes, identify the ingredients required and conveniently get them delivered.'],
  },
  {
    category: 'start',
    question: 'Does JaraMarket sell cooked food?',
    answer: ['No. JaraMarket primarily helps customers source fresh food ingredients and groceries for preparing their own meals. We make cooking easier by taking the stress out of market shopping.'],
  },
  {
    category: 'start',
    question: 'Who can use JaraMarket?',
    answer: [
      'JaraMarket serves:',
      {
        ul: [
          'Individuals and households.',
          'Families and busy professionals.',
          'Students and young adults.',
          'Home cooks and professional chefs.',
          'Restaurants and eateries.',
          'Hotels and hospitality businesses.',
          'Apartments and residential estates.',
          'Catering companies and event planners.',
          'Cafés, lounges and food vendors.',
        ],
      },
    ],
  },
  {
    category: 'start',
    question: 'Where is JaraMarket available?',
    answer: ['JaraMarket operates in selected locations. Availability depends on your delivery address and our operational coverage. Check your location in the app before placing an order.'],
  },

  // Section 2: Ordering and shopping
  {
    category: 'ordering',
    question: 'How do I place an order on JaraMarket?',
    answer: [
      {
        ol: [
          'Download and open the JaraMarket app.',
          'Browse available recipes or food ingredients.',
          'Select the meal you want to prepare or the ingredients you need.',
          'Review the ingredient list and quantities.',
          'Add your selections to your cart.',
          'Enter your delivery address.',
          'Review your order and applicable charges.',
          'Complete payment.',
          'Relax while JaraMarket coordinates your shopping and delivery.',
        ],
      },
    ],
  },
  {
    category: 'ordering',
    question: "What if I don't know what to cook?",
    answer: ['That is exactly one of the problems JaraMarket is designed to solve. Browse our recipe collections for inspiration, discover different meals and find out what ingredients you need to prepare them.'],
  },
  {
    category: 'ordering',
    question: 'Can I order ingredients without selecting a recipe?',
    answer: ['Yes. You can shop for individual food ingredients directly without selecting a recipe.'],
  },
  {
    category: 'ordering',
    question: 'Can I change the ingredients or quantities in a recipe?',
    answer: ['Yes. You can review the suggested ingredient list and adjust quantities or available alternatives before checkout.'],
  },
  {
    category: 'ordering',
    question: 'Can I order ingredients for multiple meals at once?',
    answer: ['Yes. You can select multiple recipes and combine the ingredients into one shopping order, subject to availability and app limitations.'],
  },
  {
    category: 'ordering',
    question: 'What if an ingredient I need is not listed in the app?',
    answer: ['Contact JaraMarket customer support to find out whether the ingredient can be sourced. Availability must be confirmed before it can be supplied.'],
  },

  // Section 3: Delivery and order fulfilment
  {
    category: 'delivery',
    question: 'How long does JaraMarket take to deliver?',
    answer: ['JaraMarket is designed to make ingredient shopping exceptionally fast, with a target delivery time of as little as 30 minutes in eligible service areas. Actual delivery time depends on vendor acceptance, ingredient availability, order size, traffic and delivery distance.'],
  },
  {
    category: 'delivery',
    question: 'Who buys my ingredients?',
    answer: ['JaraMarket works with participating market vendors who receive and fulfil customer orders through our Vendor App. JaraMarket coordinates the process to make shopping convenient.'],
  },
  {
    category: 'delivery',
    question: 'Will my order come from different vendors?',
    answer: ['Some orders may involve multiple vendors because different ingredients are supplied by different traders. JaraMarket coordinates the fulfilment process to bring your order together for delivery.'],
  },
  {
    category: 'delivery',
    question: 'Can I track my order?',
    answer: ['Yes. You can follow available order-status updates through the app as your order progresses.'],
  },
  {
    category: 'delivery',
    question: 'Can I order for someone else?',
    answer: ["Absolutely! You can shop for your parents, siblings, friends or loved ones, even when they live in another neighbourhood or state, provided JaraMarket serves their location. Simply provide the recipient's correct delivery address and contact details."],
  },
  {
    category: 'delivery',
    question: 'Can I order from Lagos or Abuja for someone living in Uyo?',
    answer: ["Yes. You do not have to be physically present at the delivery location. You can place an order remotely as long as the recipient's address is within JaraMarket's operational coverage."],
  },
  {
    category: 'delivery',
    question: 'What happens if a vendor does not have an ingredient?',
    answer: ['If an ingredient is unavailable, JaraMarket will follow its applicable substitution or customer-confirmation process. Where approval is required, customers will be notified before a replacement is supplied.'],
  },

  // Section 4: JaraMarket for chefs and food businesses
  {
    category: 'business',
    question: 'Can professional chefs use JaraMarket?',
    answer: ['Absolutely! JaraMarket helps professional chefs source the ingredients they need for menus, private dining, client orders and everyday kitchen operations. It reduces the time and effort spent shopping across different markets.'],
  },
  {
    category: 'business',
    question: 'Can restaurants order from JaraMarket?',
    answer: ['Yes. Restaurants can use JaraMarket to source ingredients for their daily kitchen operations without having to send staff to different markets or suppliers.'],
  },
  {
    category: 'business',
    question: 'Can hotels use JaraMarket?',
    answer: ['Yes. Hotels can use JaraMarket to source ingredients for their kitchens, restaurants, room-service operations, banquets and other hospitality services.'],
  },
  {
    category: 'business',
    question: 'Can apartments and residential estates use JaraMarket?',
    answer: ['Yes. JaraMarket can serve serviced apartments, apartment buildings and residential estates by providing convenient access to food ingredients for residents and facility management teams.'],
  },
  {
    category: 'business',
    question: 'Can catering companies use JaraMarket?',
    answer: ['Yes. Catering businesses can source ingredients for events, private functions, corporate catering and large-scale food preparation, subject to availability and agreed order capacity.'],
  },
  {
    category: 'business',
    question: 'Can businesses place bulk orders?',
    answer: ["Yes. Businesses can make larger ingredient requests depending on their requirements. For bulk orders, contact JaraMarket's corporate team to discuss quantities, availability, pricing and delivery arrangements."],
  },
  {
    category: 'business',
    question: 'Can restaurants and hotels schedule recurring orders?',
    answer: ["Recurring sourcing arrangements can be discussed with JaraMarket's corporate team. These arrangements are subject to operational capacity, availability and agreed terms."],
  },
  {
    category: 'business',
    question: 'Does JaraMarket offer special services to corporate customers?',
    answer: [
      'Yes. JaraMarket Corporate is designed to support business ingredient sourcing. Depending on the agreed arrangement, services may include:',
      {
        ul: [
          'Coordinated ingredient sourcing.',
          'Multiple-vendor fulfilment.',
          'Dedicated account support.',
          'Planned delivery arrangements.',
          'Bulk-order coordination.',
          'Recurring procurement arrangements.',
        ],
      },
    ],
  },
  {
    category: 'business',
    question: 'Can a restaurant order ingredients from different vendors in one request?',
    answer: ['Yes. JaraMarket coordinates sourcing across participating vendors, allowing businesses to request different ingredients without independently visiting multiple market stalls.'],
  },
  {
    category: 'business',
    question: "Does JaraMarket replace a restaurant's purchasing department?",
    answer: ['JaraMarket supports and simplifies the purchasing function by coordinating ingredient sourcing and delivery. It reduces the time employees spend travelling to markets, allowing kitchen teams to concentrate on food preparation and service. The business retains control of its purchasing requirements and approvals.'],
  },

  // Section 5: Payments and pricing
  {
    category: 'payments',
    question: 'How much does it cost to use JaraMarket?',
    answer: ['The total cost depends on the ingredients selected, their quantities, applicable service fees and delivery charges. All applicable charges are displayed before you confirm your order.'],
  },
  {
    category: 'payments',
    question: 'How can I pay for my order?',
    answer: ['Customers can pay using the payment methods made available at checkout in the official JaraMarket app.'],
  },
  {
    category: 'payments',
    question: 'Are there additional service or delivery charges?',
    answer: ['Yes. Applicable service and delivery charges may be added to the ingredient costs. These charges are displayed before payment.'],
  },
  {
    category: 'payments',
    question: 'Is it safe to make payments through JaraMarket?',
    answer: ['JaraMarket uses integrated payment services to process transactions. Always complete payments through the official app. Never share your payment PIN, password or OTP with anyone.'],
  },
  {
    category: 'payments',
    question: 'What happens if I am charged but my order is not fulfilled?',
    answer: ['Contact JaraMarket customer support with your order reference and payment details. Our team will investigate the transaction and guide you through the applicable resolution process.'],
  },

  // Section 6: Ingredient quality and customer support
  {
    category: 'quality',
    question: 'How do I know the ingredients will be fresh?',
    answer: ['JaraMarket works with participating vendors and expects them to supply ingredients that meet its quality requirements. Customers should inspect their orders upon delivery and report any concerns promptly.'],
  },
  {
    category: 'quality',
    question: 'What if I receive the wrong ingredient?',
    answer: ['Report the issue to customer support immediately. Include your order reference and, where possible, photographs of the item received.'],
  },
  {
    category: 'quality',
    question: 'What if an ingredient is damaged or of poor quality?',
    answer: ['Contact customer support as soon as possible after delivery. Provide evidence of the affected item so that the complaint can be assessed.'],
  },
  {
    category: 'quality',
    question: 'Can I cancel an order?',
    answer: ['Cancellation depends on the stage of fulfilment. Contact customer support immediately if you need to cancel. Orders already being sourced or dispatched may be subject to cancellation restrictions.'],
  },
  {
    category: 'quality',
    question: 'How do I report a problem with my order?',
    answer: ['Use the customer-support channel provided in the JaraMarket app or visit the official website. Provide your order reference, a description of the issue and any relevant photographs.'],
  },
  {
    category: 'quality',
    question: 'How can I become a JaraMarket vendor?',
    answer: ["Market traders and food ingredient suppliers can express interest through JaraMarket's vendor onboarding process. Participation is subject to registration and approval."],
  },

  // Section 7: Convenience and customer experience
  {
    category: 'convenience',
    question: 'Can I use JaraMarket while I am at work?',
    answer: ['Yes. Place your order from wherever you are and provide your preferred delivery address. JaraMarket will coordinate the sourcing and delivery, subject to service availability.'],
  },
  {
    category: 'convenience',
    question: 'Can I shop for my family while I am away?',
    answer: ['Yes. You can place an order for someone in a JaraMarket service area, even if you are in another city or country. Provide accurate recipient and delivery details.'],
  },
  {
    category: 'convenience',
    question: 'Does JaraMarket help people who do not know how to prepare certain meals?',
    answer: ['JaraMarket helps customers discover recipes and identify the ingredients required to prepare them. Our recipe collections provide a starting point for exploring and preparing different meals.'],
  },
  {
    category: 'convenience',
    question: 'Can JaraMarket help me plan meals for the week?',
    answer: ["JaraMarket's recipe discovery experience helps customers explore meals and organize their ingredient shopping. The availability of personalized meal-planning features depends on the features released in the app."],
  },
  {
    category: 'convenience',
    question: 'Why should I use JaraMarket instead of going to the market myself?',
    answer: [
      "Because your time is valuable. You don't have to spend time travelling to the market, navigating crowded stalls, searching for different ingredients or visiting multiple vendors.",
      'Tell us what you want to prepare. We coordinate the shopping and delivery.',
    ],
  },
  {
    category: 'convenience',
    question: 'How can I recommend JaraMarket to friends and family?',
    answer: ['Share JaraMarket with friends, relatives and colleagues. Where referral rewards are available, you can participate through the referral feature in the app.'],
  },

  // Section 8: JaraMarket Corporate – business partnership
  {
    category: 'corporate',
    question: 'How can a hotel, restaurant or apartment partner with JaraMarket?',
    answer: ['Businesses interested in using JaraMarket for their ingredient-sourcing needs can contact our corporate team to discuss their requirements, operational needs and partnership arrangements.'],
  },
  {
    category: 'corporate',
    question: 'Can JaraMarket support businesses with different kitchen sizes and requirements?',
    answer: ['Yes. JaraMarket aims to serve businesses with different ingredient requirements, from small kitchens and independent restaurants to larger hotel and catering operations. Order capacity and fulfilment arrangements must be confirmed.'],
  },
  {
    category: 'corporate',
    question: 'Can businesses request specific brands, grades or quality specifications?',
    answer: ['Businesses can communicate their preferred ingredient specifications when making sourcing requests. Fulfilment depends on availability and confirmation of the requested specifications.'],
  },
  {
    category: 'corporate',
    question: 'Can JaraMarket provide invoices for business orders?',
    answer: ['Business customers should discuss invoicing requirements with the JaraMarket corporate team. Available documentation and billing arrangements will depend on the agreed corporate service.'],
  },
  {
    category: 'corporate',
    question: 'How can my business get started with JaraMarket Corporate?',
    answer: ['Contact the JaraMarket corporate team, explain your business and ingredient requirements, and discuss the most suitable sourcing and delivery arrangement.'],
  },
];

// Plain text of an answer, used for search.
const answerText = (answer) => answer
  .map((block) => (typeof block === 'string' ? block : (block.ul || block.ol).join(' ')))
  .join(' ');

const AnswerBlock = ({ block }) => {
  if (typeof block === 'string') return <p>{block}</p>;
  if (block.ol) return <ol>{block.ol.map((li) => <li key={li}>{li}</li>)}</ol>;
  return <ul>{block.ul.map((li) => <li key={li}>{li}</li>)}</ul>;
};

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
      && (!q || f.question.toLowerCase().includes(q) || answerText(f.answer).toLowerCase().includes(q)));
  }, [category, query]);

  const toggle = (question) => setOpenQuestion((cur) => (cur === question ? null : question));

  return (
    <div className="faq-page animate-fade">
      <SEO title="FAQ - Frequently Asked Questions" />

      {/* Header */}
      <section className="faq-hero">
        <div className="container faq-hero-inner">
          <span className="section-eyebrow">Market at Your Door</span>
          <h1 className="faq-title">
            Frequently asked <span className="gradient-text">questions</span>
          </h1>
          <p className="faq-lead">
            JaraMarket helps individuals and businesses decide what to cook, source the food ingredients they need
            and have them delivered to their doorstep or business location.
          </p>

          <label className="faq-search">
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search questions, e.g. delivery, bulk order, vendor"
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
                      <div className="faq-a-body">
                        {item.answer.map((block, j) => <AnswerBlock key={j} block={block} />)}
                      </div>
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
            <h2 className="faq-support-title">JaraMarket – Market at Your Door.</h2>
            <p className="faq-support-text">
              From your home kitchen to the biggest commercial kitchen, JaraMarket brings food ingredient sourcing
              closer to you. Whether you are cooking for your family, preparing meals professionally, running a
              restaurant or managing a hotel, we make getting your ingredients easier.
            </p>
          </div>
          <div className="faq-support-actions">
            <a href="mailto:support@jaramarket.com.ng" className="btn-primary sec-btn">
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
