import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building, Users, BarChart, Target, Shield,
  Layers, Package, CreditCard, Smartphone, Truck,
  Factory, Utensils, Home as HomeIcon, School,
  Brain, TrendingUp, PieChart, Zap as ZapIcon,
  CheckCircle, Award, Globe as GlobeIcon,
  Calendar, Briefcase,
  ChefHat, ListChecks, ShoppingBag, Clock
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

      {/* ── How It Works ── */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 44px)', marginBottom: '16px' }}>
              The Platform <span className="gradient-text">Model</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
              JaraMarket operates at the intersection of four pillars — each reinforcing the other to create
              a defensible, scalable food supply infrastructure.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px'
          }}>
            <PillarCard
              icon={<Layers size={24} />}
              number="01"
              title="Digital Commerce"
              desc="Consumer-facing marketplace for recipe-based ingredient ordering. Seamless checkout, service fees, and recurring engagement."
            />
            <PillarCard
              icon={<Users size={24} />}
              number="02"
              title="Vendor Infrastructure"
              desc="Digital onboarding of traditional market vendors. Dedicated devices, order management, performance monitoring, and automated settlement."
            />
            <PillarCard
              icon={<Package size={24} />}
              number="03"
              title="Procurement Technology"
              desc="Smart ingredient matching, inventory visibility, demand forecasting, and supplier integration for efficient sourcing at scale."
            />
            <PillarCard
              icon={<Truck size={24} />}
              number="04"
              title="Logistics Intelligence"
              desc="Ryda Dispatch network — route optimization, real-time tracking, multi-vendor consolidation, and last-mile delivery coordination."
            />
          </div>
        </div>
      </section>

      {/* ── Revenue Streams ── */}
      <section style={{
        padding: '80px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--card-border)',
        borderBottom: '1px solid var(--card-border)'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 44px)', marginBottom: '16px' }}>
              Diversified <span className="gradient-text">Revenue Streams</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '560px', margin: '0 auto' }}>
              Multiple monetization layers across the value chain — from consumer transactions to enterprise partnerships.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px'
          }}>
            <RevenueCard
              icon={<CreditCard size={24} />}
              title="Consumer Service Fees"
              desc="Transaction fees on every ingredient order placed through the platform."
              metric="Primary Revenue"
            />
            <RevenueCard
              icon={<Shield size={24} />}
              title="Vendor Transaction Fees"
              desc="Commission on vendor sales facilitated through the marketplace."
              metric="Recurring Revenue"
            />
            <RevenueCard
              icon={<BarChart size={24} />}
              title="Supplier & Brand Advertising"
              desc="Promoted placements, sponsored recipes, and featured ingredient listings."
              metric="Growth Revenue"
            />
            <RevenueCard
              icon={<Building size={24} />}
              title="Commercial Partnerships"
              desc="Enterprise contracts with hotels, restaurants, schools, and institutions."
              metric="Enterprise Revenue"
            />
          </div>
        </div>
      </section>

      {/* ── Vendor Network ── */}
      <section className="section-padding">
        <div className="container">
          <div className="responsive-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '80px',
            alignItems: 'center'
          }}>
            <div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '20px' }}>
                Empowering Every Vendor as a <span className="gradient-text">Fulfilment Partner</span>
              </h2>
              <p style={{
                fontSize: '17px',
                color: 'var(--text-secondary)',
                marginBottom: '32px',
                lineHeight: '1.7'
              }}>
                JaraMarket transforms traditional market vendors into digital fulfilment partners —
                providing the technology, tools, and infrastructure to scale their business while ensuring
                reliable supply for our customers.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                <VendorFeature icon={<CheckCircle size={16} />} text="Digital onboarding of traditional market vendors" />
                <VendorFeature icon={<Smartphone size={16} />} text="Dedicated Jara Vendor devices for order management" />
                <VendorFeature icon={<CheckCircle size={16} />} text="Real-time order acceptance and fulfilment tracking" />
                <VendorFeature icon={<BarChart size={16} />} text="Vendor performance monitoring and analytics" />
                <VendorFeature icon={<Package size={16} />} text="Complete transaction and sales records" />
                <VendorFeature icon={<CreditCard size={16} />} text="Automated payment and settlement infrastructure" />
              </ul>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {[
                { icon: <Users size={28} />, label: '10,000+ Vendors', desc: 'Target onboarded' },
                { icon: <Smartphone size={28} />, label: 'Digital Devices', desc: 'Deployed per vendor' },
                { icon: <ZapIcon size={28} />, label: 'Real-time Orders', desc: 'Instant acceptance' },
                { icon: <CreditCard size={28} />, label: 'Auto Settlement', desc: 'Daily payouts' },
              ].map(({ icon, label, desc }) => (
                <div key={label} className="card glass" style={{ textAlign: 'center', padding: '32px 20px' }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--btn-text)',
                    margin: '0 auto 16px'
                  }}>
                    {icon}
                  </div>
                  <p style={{ fontWeight: '700', fontSize: '18px', marginBottom: '4px' }}>{label}</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Jara Corporate ── */}
      <section style={{ padding: '100px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 44px)', marginBottom: '16px' }}>
              Jara <span className="gradient-text">Corporate</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
              A dedicated B2B division serving high-volume institutional buyers with reliable, scheduled,
              and cost-optimized food supply procurement.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px'
          }}>
            {[
              { icon: <Building size={24} />, title: 'Hotels', desc: 'Daily fresh ingredient supply for kitchens' },
              { icon: <Utensils size={24} />, title: 'Restaurants', desc: 'Consistent quality & volume for menus' },
              { icon: <HomeIcon size={24} />, title: 'Apartments', desc: 'Resident meal ingredient subscriptions' },
              { icon: <Factory size={24} />, title: 'Catering Companies', desc: 'Bulk orders for events & functions' },
              { icon: <Briefcase size={24} />, title: 'Corporate Offices', desc: 'Employee meal programs & pantries' },
              { icon: <School size={24} />, title: 'Schools & Institutions', desc: 'Nutrition-compliant food procurement' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card glass" style={{ padding: '32px 24px', textAlign: 'center' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--btn-text)',
                  margin: '0 auto 20px'
                }}>
                  {icon}
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Meal Predictor ── */}
      <section className="section-padding" style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
      }}>
        <div className="container">
          <div className="responsive-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '60px',
            alignItems: 'center'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <Brain size={36} color="#fff" />
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '20px', color: '#fff' }}>
                <span className="gradient-text" style={{
                  background: 'linear-gradient(135deg, #fff, #FFE080)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  Meal Predictor
                </span>
              </h2>
              <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '24px', lineHeight: '1.7' }}>
                AI-powered meal planning for health-conscious users — especially those with underlying conditions.
                Automatic ingredient identification, nutritional optimization, and seamless ordering.
              </p>
              <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.75)', fontStyle: 'italic', lineHeight: '1.6' }}>
                "Statistics show that we are what we eat. Eat well and live well."
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <MonetizationCard
                icon={<Award size={24} />}
                title="Paid Meal-Planning Subscriptions"
                desc="Tiered monthly/annual plans with personalized nutrition goals, condition-specific menus, and automated shopping lists."
              />
              <MonetizationCard
                icon={<Calendar size={24} />}
                title="Weekly & Monthly Meal Plans"
                desc="Pre-curated plans for families, fitness enthusiasts, medical diets (diabetic, hypertension, keto), and cultural preferences."
              />
              <MonetizationCard
                icon={<TrendingUp size={24} />}
                title="Premium Meal Recommendations"
                desc="AI-driven suggestions based on health data, seasonal availability, budget optimization, and vendor proximity."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Investment Opportunities ── */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 44px)', marginBottom: '16px' }}>
              Investment <span className="gradient-text">Opportunities</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
              Multiple pathways to participate in building Africa's food supply infrastructure.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px'
          }}>
            <InvestmentCard
              icon={<Target size={24} />}
              title="Jara Franchise"
              desc="Territory-based franchise model for market operations, vendor onboarding, and logistics coordination in new cities."
              highlight="Territory Rights"
            />
            <InvestmentCard
              icon={<Users size={24} />}
              title="Refer & Earn"
              desc="Commission-based referral program for vendor acquisition, customer onboarding, and corporate lead generation."
              highlight="Performance-Based"
            />
            <InvestmentCard
              icon={<PieChart size={24} />}
              title="Share Holding"
              desc="Equity participation in the platform — benefiting from transaction volume growth across all revenue streams."
              highlight="Equity Upside"
            />
            <InvestmentCard
              icon={<Award size={24} />}
              title="Co-Founder Partnership"
              desc="Strategic operational partnership with equity, governance rights, and revenue share in specific verticals or geographies."
              highlight="Strategic Role"
            />
          </div>
        </div>
      </section>

      {/* ── Investment Positioning ── */}
      <section style={{
        padding: '80px 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--card-border)',
        borderBottom: '1px solid var(--card-border)'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 44px)', marginBottom: '16px' }}>
              Our <span className="gradient-text">Investment Positioning</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}>
              JaraMarket's defensibility comes from the unique combination of four infrastructure layers —
              each difficult to replicate alone, nearly impossible to replicate together.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px'
          }}>
            <PositioningCard
              number="1"
              icon={<GlobeIcon size={28} />}
              title="Digital Commerce"
              desc="Consumer marketplace with recipe intelligence, habitual ordering, and high-frequency engagement data."
            />
            <PositioningCard
              number="2"
              icon={<Users size={28} />}
              title="Vendor Infrastructure"
              desc="Proprietary vendor onboarding, device deployment, performance management, and settlement rails."
            />
            <PositioningCard
              number="3"
              icon={<Package size={28} />}
              title="Procurement Technology"
              desc="Smart sourcing algorithms, supplier integration, demand forecasting, and inventory orchestration."
            />
            <PositioningCard
              number="4"
              icon={<Truck size={28} />}
              title="Logistics Intelligence"
              desc="Ryda Dispatch network — multi-vendor consolidation, route optimization, and last-mile coordination."
            />
          </div>

          <div style={{ textAlign: 'center', marginTop: '60px', paddingTop: '40px', borderTop: '1px solid var(--card-border)' }}>
            <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 32px', lineHeight: '1.7' }}>
              This combination creates a <strong>flywheel effect</strong>: more consumers attract more vendors,
              which improves procurement efficiency, which lowers logistics costs, which improves consumer experience,
              which drives more volume — compounding defensibility at every layer.
            </p>
            <Link to="/contact" className="btn-primary" style={{ padding: '16px 32px', fontSize: '18px' }}>
              Discuss Investment <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Vision Banner ── */}
      <section className="section-padding" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 40px)', marginBottom: '20px' }}>
            Building Africa's <span className="gradient-text">Food Future</span>
          </h2>
          <p style={{
            fontSize: '18px',
            color: 'var(--text-secondary)',
            maxWidth: '700px',
            margin: '0 auto 40px',
            lineHeight: '1.7'
          }}>
            JaraMarket is evolving into a full African food commerce ecosystem — a recipe intelligence platform,
            smart nutrition marketplace, vendor optimization network, and logistics-driven food infrastructure
            company across Africa.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary" style={{ padding: '14px 32px', fontSize: '17px' }}>
              Partner With Us <ArrowRight size={18} />
            </Link>
            <a
              href="mailto:support@jaramarket.com.ng"
              className="btn-outline"
              style={{ padding: '14px 32px', fontSize: '17px' }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ── Sub-components ── */

const PillarCard = ({ icon, number, title, desc }) => (
  <div className="card glass" style={{ textAlign: 'left', position: 'relative', overflow: 'hidden' }}>
    <div style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      fontSize: '48px',
      fontWeight: '800',
      color: 'var(--primary-glow)',
      fontFamily: 'var(--font-heading)',
      opacity: 0.5
    }}>
      {number}
    </div>
    <div style={{
      width: '48px',
      height: '48px',
      background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--btn-text)',
      marginBottom: '20px'
    }}>
      {icon}
    </div>
    <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>{desc}</p>
  </div>
);

const RevenueCard = ({ icon, title, desc, metric }) => (
  <div className="card glass" style={{ textAlign: 'left', padding: '32px 24px' }}>
    <div style={{
      width: '48px',
      height: '48px',
      background: 'var(--primary-glow)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--primary)',
      marginBottom: '20px'
    }}>
      {icon}
    </div>
    <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', marginBottom: '16px' }}>{desc}</p>
    <span style={{
      fontSize: '12px',
      fontWeight: '600',
      color: 'var(--primary)',
      background: 'var(--primary-glow)',
      padding: '4px 12px',
      borderRadius: '20px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }}>
      {metric}
    </span>
  </div>
);

const VendorFeature = ({ icon, text }) => (
  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '500', fontSize: '15px' }}>
    <div style={{
      color: 'var(--primary)',
      background: 'var(--primary-glow)',
      padding: '6px',
      borderRadius: '8px',
      display: 'flex',
      flexShrink: 0
    }}>
      {icon}
    </div>
    {text}
  </li>
);

const MonetizationCard = ({ icon, title, desc }) => (
  <div className="card glass" style={{ textAlign: 'left', padding: '24px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div style={{
        width: '44px',
        height: '44px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        flexShrink: 0
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#fff', marginBottom: '4px' }}>{title}</h3>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px', lineHeight: '1.5', margin: 0 }}>{desc}</p>
      </div>
    </div>
  </div>
);

const InvestmentCard = ({ icon, title, desc, highlight }) => (
  <div className="card glass" style={{ textAlign: 'left', padding: '32px 24px', position: 'relative' }}>
    <div style={{
      position: 'absolute',
      top: '16px',
      right: '16px',
      fontSize: '10px',
      fontWeight: '700',
      color: 'var(--primary)',
      background: 'var(--primary-glow)',
      padding: '4px 8px',
      borderRadius: '4px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }}>
      {highlight}
    </div>
    <div style={{
      width: '48px',
      height: '48px',
      background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--btn-text)',
      marginBottom: '20px'
    }}>
      {icon}
    </div>
    <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>{desc}</p>
  </div>
);

const PositioningCard = ({ number, icon, title, desc }) => (
  <div className="card glass" style={{ textAlign: 'left', position: 'relative', padding: '32px 24px' }}>
    <div style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      width: '36px',
      height: '36px',
      background: 'var(--primary-glow)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--primary)',
      fontWeight: '700',
      fontSize: '16px',
      fontFamily: 'var(--font-heading)'
    }}>
      {number}
    </div>
    <div style={{
      width: '56px',
      height: '56px',
      background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--btn-text)',
      marginBottom: '20px'
    }}>
      {icon}
    </div>
    <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>{desc}</p>
  </div>
);

export default Home;