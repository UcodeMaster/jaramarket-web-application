import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, Brain, Briefcase, Building, Calendar, CheckCircle, ChefHat,
  Clock, CreditCard, Factory, Globe as GlobeIcon, Home as HomeIcon, Layers,
  ListChecks, Package, PieChart, School, Shield, ShoppingBag, Smartphone, Target,
  TrendingUp, Truck, Users, Utensils, Zap as ZapIcon
} from 'lucide-react';
import SEO from '../components/SEO';

const Home = () => {
  // iOS detection - computed during render (client-side only)
  const isIOS = typeof navigator !== 'undefined'
    ? /iPad|iPhone|iPod/.test(navigator.userAgent || navigator.vendor || window.opera) && !window.MSStream
    : false;

  const heroSteps = ["Discover recipes", "Get ingredients", "Delivered in 50 min"];

  return (
    <div className="animate-fade">
      <SEO
        title="Home"
        description="JaraMarket — Organizing Africa's fragmented food supply market through technology, vendor networks, and logistics intelligence. Connecting consumers with ingredient vendors, empowering local markets, and building the future of food commerce."
      />

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />

        <div className="container hero-inner">
          <div className="hero-grid">
            {/* Left: copy */}
            <div className="hero-copy">
              <span className="hero-eyebrow">
                <span className="hero-eyebrow-dot" />
                Recipes · Ingredients · Delivery
              </span>

              <h1 className="hero-title">
                You want to prepare something delicious, but you don&apos;t even know where to start.
                <span className="hero-title-sub">
                  And the thought of going to the market? <span className="hero-title-accent">Exhausting!</span>
                </span>
              </h1>

              <p className="hero-lead">
                <strong>Switch to JaraMarket.</strong> Discover what to cook, get your recipe
                ingredients and have them delivered to your doorstep in as little as 50 minutes.
              </p>

              <p className="hero-tagline">Take a rest while we do the rest.</p>

              <div className="hero-ctas">
                <a
                  href={isIOS
                    ? 'https://apps.apple.com/ng/iphone/search?term=jaramarket'
                    : 'https://play.google.com/store/apps/details?id=com.jaramarket.customer'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary hero-btn"
                >
                  Start Your Order
                  <ArrowRight size={18} />
                </a>
                <Link to="/faq" className="hero-btn-secondary">
                  How It Works
                </Link>
              </div>

              <ol className="hero-steps">
                {heroSteps.map((step, i) => (
                  <li key={step}>
                    <span className="hero-step-num">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: product preview */}
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-card">
                <div className="hero-card-head">
                  <div>
                    <p className="hero-card-label">Tonight&apos;s recipe</p>
                    <p className="hero-card-title">Party Jollof Rice</p>
                  </div>
                  <span className="hero-card-badge">
                    <Utensils size={14} /> Serves 4
                  </span>
                </div>

                <ul className="hero-ingredients">
                  {['Long-grain rice', 'Fresh tomatoes & tatashe', 'Scotch bonnet peppers', 'Onions & seasoning', 'Chicken (1kg)'].map((item) => (
                    <li key={item}>
                      <CheckCircle size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="hero-eta">
                  <div className="hero-eta-row">
                    <span className="hero-eta-icon"><Truck size={18} /></span>
                    <div style={{ flex: 1 }}>
                      <p className="hero-eta-title">On its way to you</p>
                      <p className="hero-eta-sub">From a verified vendor near you</p>
                    </div>
                    <span className="hero-eta-time">≤ 50 min</span>
                  </div>
                  <div className="hero-progress"><span /></div>
                </div>
              </div>

              <div className="hero-float hero-float-top">
                <Shield size={16} /> Vendor verified
              </div>
              <div className="hero-float hero-float-bottom">
                <CreditCard size={16} /> One-tap checkout
              </div>
            </div>
          </div>

          {/* Value strip */}
          <div className="hero-features">
            {[
              { icon: <Truck size={20} />, title: 'Doorstep Delivery', desc: 'Fresh ingredients in under 50 minutes' },
              { icon: <Package size={20} />, title: 'Recipe Intelligence', desc: 'Curated recipes with ingredient kits' },
              { icon: <Shield size={20} />, title: 'Vendor Verified', desc: 'Every vendor vetted for quality' },
              { icon: <CreditCard size={20} />, title: 'Seamless Checkout', desc: 'Multiple payment options' },
            ].map((item) => (
              <div key={item.title} className="hero-feature">
                <span className="hero-feature-icon">{item.icon}</span>
                <div>
                  <p className="hero-feature-title">{item.title}</p>
                  <p className="hero-feature-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Thesis ── */}
      <section className="thesis">
        <div className="container">
          <div className="thesis-head">
            <span className="thesis-eyebrow">What is JaraMarket</span>
            <p className="thesis-statement">
              A technology-enabled <span className="thesis-hl">recipe and ingredient marketplace</span> that
              helps you decide what to cook, select recipes or ingredients, purchase what you need and
              receive your order at your doorstep within minutes.
            </p>
            <p className="thesis-punch">
              <Clock size={20} /> We mean minutes.
            </p>
          </div>

          <ol className="thesis-steps">
            {[
              { icon: <ChefHat size={22} />, title: 'Decide', desc: 'Get inspired on what to cook today' },
              { icon: <ListChecks size={22} />, title: 'Select', desc: 'Pick a recipe or individual ingredients' },
              { icon: <ShoppingBag size={22} />, title: 'Purchase', desc: 'Pay securely in a few taps' },
              { icon: <Truck size={22} />, title: 'Receive', desc: 'Delivered to your doorstep in minutes' },
            ].map((step, i) => (
              <li key={step.title} className="thesis-step">
                <div className="thesis-step-top">
                  <span className="thesis-step-icon">{step.icon}</span>
                  <span className="thesis-step-num">0{i + 1}</span>
                </div>
                <p className="thesis-step-title">{step.title}</p>
                <p className="thesis-step-desc">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Platform Model ── */}
      <section className="platform">
        <div className="container">
          <div className="sec-head">
            <div>
              <span className="section-eyebrow">The Platform Model</span>
              <h2 className="sec-title">
                Four pillars. <span className="gradient-text">One food supply infrastructure.</span>
              </h2>
            </div>
            <p className="sec-intro">
              JaraMarket operates at the intersection of four pillars, each reinforcing the others
              to create a defensible, scalable food supply infrastructure.
            </p>
          </div>

          <div className="platform-grid">
            {[
              {
                icon: <Layers size={24} />,
                title: 'Digital Commerce',
                desc: 'Consumer-facing marketplace for recipe-based ingredient ordering, built for recurring engagement.',
                points: ['Recipe-based ordering', 'Seamless checkout', 'Service fees'],
              },
              {
                icon: <Users size={24} />,
                title: 'Vendor Infrastructure',
                desc: 'Digital onboarding of traditional market vendors, giving them the tools to fulfil orders reliably.',
                points: ['Dedicated devices', 'Order management', 'Automated settlement'],
              },
              {
                icon: <Package size={24} />,
                title: 'Procurement Technology',
                desc: 'Efficient sourcing at scale through data and direct supplier integration.',
                points: ['Smart ingredient matching', 'Inventory visibility', 'Demand forecasting'],
              },
              {
                icon: <Truck size={24} />,
                title: 'Logistics Intelligence',
                desc: 'The Ryda Dispatch network coordinates every order from market stall to doorstep.',
                points: ['Route optimisation', 'Real-time tracking', 'Multi-vendor consolidation'],
              },
            ].map((pillar, i) => (
              <article key={pillar.title} className="platform-card">
                <div className="platform-card-top">
                  <span className="platform-card-icon">{pillar.icon}</span>
                  <span className="platform-card-num">0{i + 1}</span>
                </div>
                <h3 className="platform-card-title">{pillar.title}</h3>
                <p className="platform-card-desc">{pillar.desc}</p>
                <ul className="platform-card-points">
                  {pillar.points.map((pt) => (
                    <li key={pt}><CheckCircle size={16} />{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vendor Network ── */}
      <section className="vendors">
        <div className="container vendors-grid">
          <div>
            <span className="section-eyebrow">For Vendors</span>
            <h2 className="sec-title">
              Every vendor, a <span className="gradient-text">fulfilment partner.</span>
            </h2>
            <p className="sec-lead">
              JaraMarket transforms traditional market vendors into digital fulfilment partners,
              providing the technology, tools and infrastructure to scale their business while
              ensuring reliable supply for our customers.
            </p>
            <ul className="check-list">
              {[
                'Digital onboarding of market vendors',
                'Dedicated Jara Vendor devices',
                'Real-time order acceptance & tracking',
                'Performance monitoring & analytics',
                'Complete transaction & sales records',
                'Automated payment & settlement',
              ].map((text) => (
                <li key={text}><CheckCircle size={18} />{text}</li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary sec-btn">
              Become a Vendor <ArrowRight size={18} />
            </Link>
          </div>

          <div className="vendors-panel">
            <p className="vendors-panel-label">Vendor toolkit</p>
            <div className="vendors-stats">
              {[
                { icon: <Users size={22} />, value: '10,000+', label: 'Vendors targeted for onboarding' },
                { icon: <Smartphone size={22} />, value: '1 device', label: 'Dedicated per vendor' },
                { icon: <ZapIcon size={22} />, value: 'Real-time', label: 'Instant order acceptance' },
                { icon: <CreditCard size={22} />, value: 'Daily', label: 'Automated payouts' },
              ].map((s) => (
                <div key={s.label} className="vendors-stat">
                  <span className="vendors-stat-icon">{s.icon}</span>
                  <p className="vendors-stat-value">{s.value}</p>
                  <p className="vendors-stat-label">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Jara Corporate ── */}
      <section className="corporate">
        <div className="container">
          <div className="sec-head">
            <div>
              <span className="section-eyebrow">Jara Corporate</span>
              <h2 className="sec-title">
                Food supply for <span className="gradient-text">institutions that can&apos;t run out.</span>
              </h2>
            </div>
            <p className="sec-intro">
              A dedicated B2B division serving high-volume institutional buyers with reliable,
              scheduled and cost-optimised food supply procurement.
            </p>
          </div>

          <div className="corporate-grid">
            {[
              { icon: <Building size={22} />, title: 'Hotels', desc: 'Daily fresh ingredient supply for kitchens' },
              { icon: <Utensils size={22} />, title: 'Restaurants', desc: 'Consistent quality and volume for menus' },
              { icon: <HomeIcon size={22} />, title: 'Apartments', desc: 'Resident meal ingredient subscriptions' },
              { icon: <Factory size={22} />, title: 'Catering Companies', desc: 'Bulk orders for events and functions' },
              { icon: <Briefcase size={22} />, title: 'Corporate Offices', desc: 'Employee meal programmes and pantries' },
              { icon: <School size={22} />, title: 'Schools & Institutions', desc: 'Nutrition-compliant food procurement' },
            ].map((c) => (
              <div key={c.title} className="corporate-item">
                <span className="corporate-icon">{c.icon}</span>
                <div>
                  <h3 className="corporate-title">{c.title}</h3>
                  <p className="corporate-desc">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="corporate-cta">
            <p>Need scheduled, high-volume supply for your organisation?</p>
            <Link to="/contact" className="btn-primary sec-btn">
              Talk to Jara Corporate <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Meal Predictor ── */}
      <section className="predictor">
        <div className="container predictor-grid">
          <div>
            <span className="section-eyebrow">Meal Predictor</span>
            <h2 className="sec-title">
              Eat well, <span className="gradient-text">planned for you.</span>
            </h2>
            <p className="sec-lead">
              AI-powered meal planning for health-conscious users, especially those with
              underlying conditions. Automatic ingredient identification, nutritional
              optimisation and seamless ordering.
            </p>
            <blockquote className="predictor-quote">
              &ldquo;Statistics show that we are what we eat. Eat well and live well.&rdquo;
            </blockquote>
          </div>

          <div className="predictor-list">
            {[
              { icon: <Award size={22} />, title: 'Meal-Planning Subscriptions', desc: 'Tiered monthly and annual plans with personalised nutrition goals, condition-specific menus and automated shopping lists.' },
              { icon: <Calendar size={22} />, title: 'Weekly & Monthly Meal Plans', desc: 'Pre-curated plans for families, fitness enthusiasts, medical diets (diabetic, hypertension, keto) and cultural preferences.' },
              { icon: <Brain size={22} />, title: 'Smart Recommendations', desc: 'Suggestions based on health data, seasonal availability, budget and vendor proximity.' },
            ].map((m) => (
              <div key={m.title} className="predictor-item">
                <span className="predictor-icon">{m.icon}</span>
                <div>
                  <h3 className="predictor-title">{m.title}</h3>
                  <p className="predictor-desc">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Investment Opportunities ── */}
      <section className="invest">
        <div className="container">
          <div className="sec-head">
            <div>
              <span className="section-eyebrow">Partner &amp; Invest</span>
              <h2 className="sec-title">
                Build Africa&apos;s food infrastructure <span className="gradient-text">with us.</span>
              </h2>
            </div>
            <p className="sec-intro">
              Multiple pathways to participate in building Africa&apos;s food supply infrastructure,
              from performance-based referrals to strategic partnership.
            </p>
          </div>

          <div className="invest-grid">
            {[
              { icon: <Target size={22} />, tag: 'Territory Rights', title: 'Jara Franchise', desc: 'Territory-based franchise model for market operations, vendor onboarding and logistics coordination in new cities.' },
              { icon: <Users size={22} />, tag: 'Performance-Based', title: 'Refer & Earn', desc: 'Commission-based referral programme for vendor acquisition, customer onboarding and corporate lead generation.' },
              { icon: <PieChart size={22} />, tag: 'Equity Upside', title: 'Shareholding', desc: 'Equity participation in the platform, benefiting from transaction volume growth across all revenue streams.' },
              { icon: <Award size={22} />, tag: 'Strategic Role', title: 'Co-Founder Partnership', desc: 'Strategic operational partnership with equity, governance rights and revenue share in specific verticals or geographies.' },
            ].map((o) => (
              <article key={o.title} className="invest-card">
                <div className="invest-card-top">
                  <span className="invest-icon">{o.icon}</span>
                  <span className="invest-tag">{o.tag}</span>
                </div>
                <h3 className="invest-title">{o.title}</h3>
                <p className="invest-desc">{o.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Investment Positioning ── */}
      <section className="moat">
        <div className="container moat-grid">
          <div>
            <span className="section-eyebrow">Our Positioning</span>
            <h2 className="sec-title">
              Hard to copy alone. <span className="gradient-text">Nearly impossible together.</span>
            </h2>
            <p className="sec-lead">
              JaraMarket&apos;s defensibility comes from combining four infrastructure layers,
              each difficult to replicate on its own.
            </p>

            <ol className="moat-layers">
              {[
                { icon: <GlobeIcon size={20} />, title: 'Digital Commerce', desc: 'Consumer marketplace with recipe intelligence, habitual ordering and high-frequency engagement data.' },
                { icon: <Users size={20} />, title: 'Vendor Infrastructure', desc: 'Proprietary vendor onboarding, device deployment, performance management and settlement rails.' },
                { icon: <Package size={20} />, title: 'Procurement Technology', desc: 'Smart sourcing, supplier integration, demand forecasting and inventory orchestration.' },
                { icon: <Truck size={20} />, title: 'Logistics Intelligence', desc: 'Ryda Dispatch network: multi-vendor consolidation, route optimisation and last-mile coordination.' },
              ].map((l, i) => (
                <li key={l.title} className="moat-layer">
                  <span className="moat-num">{i + 1}</span>
                  <div>
                    <h3 className="moat-title">{l.icon}{l.title}</h3>
                    <p className="moat-desc">{l.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="moat-card">
            <span className="moat-card-icon"><TrendingUp size={24} /></span>
            <h3 className="moat-card-title">The JaraMarket flywheel</h3>
            <ul className="moat-flow">
              {['More consumers', 'More vendors', 'Better procurement', 'Lower logistics costs', 'Better experience'].map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="moat-card-text">
              Each turn drives more volume, compounding defensibility at every layer.
            </p>
            <Link to="/contact" className="btn-primary sec-btn">
              Discuss Investment <ArrowRight size={18} />
            </Link>
          </aside>
        </div>
      </section>

      {/* ── Vision Banner ── */}
      <section className="vision">
        <div className="container">
          <div className="vision-box">
            <span className="section-eyebrow">Our Vision</span>
            <h2 className="vision-title">Building Africa&apos;s food future.</h2>
            <p className="vision-text">
              JaraMarket is evolving into a full African food commerce ecosystem: a recipe
              intelligence platform, smart nutrition marketplace, vendor optimisation network and
              logistics-driven food infrastructure company.
            </p>
            <div className="vision-ctas">
              <Link to="/contact" className="btn-primary sec-btn">
                Partner With Us <ArrowRight size={18} />
              </Link>
              <a href="mailto:support@jaramarket.com.ng" className="vision-btn-ghost">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
