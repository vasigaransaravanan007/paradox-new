import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  SiteHeader,
  SplitReveal,
  HeadlineRule,
  AnimatedCounter,
  PreFooterCTA,
  SiteFooter
} from '../components/WedesignShared'

const SERVICES = [
  {
    num: '01',
    name: 'Brand',
    items: [
      'Personal Branding',
      'Business Branding',
      'Cinematic Shoots',
      'Websites & Landing Pages'
    ]
  },
  {
    num: '02',
    name: 'Reach',
    items: [
      'PR & Press',
      'Social Media',
      'Advertising',
      'Email Marketing'
    ]
  },
  {
    num: '03',
    name: 'Systems',
    items: [
      'CRM',
      'AI Automations',
      'Funnels & Conversion Tracking',
      'Analytics & Reporting'
    ]
  }
]

const KPI_STATS = [
  {
    start: 1,
    target: 70,
    suffix: '%+',
    decimals: 0,
    label:
      'Increase in brand visibility through strategic SEO, Meta Ads, and performance-driven digital marketing campaigns.'
  },
  {
    start: 1,
    target: 2,
    suffix: 'x ↑',
    decimals: 0,
    label:
      'Twice better click through rate of our ads than industry average. Great Ads = More Quality Clicks.'
  },
  {
    start: 1,
    target: 30,
    suffix: '% ↓',
    decimals: 0,
    label:
      'At least 30% lower CPMs on average. Perks of killer ads with a solid media buying strategy.'
  },
  {
    start: 1,
    target: 83.33,
    suffix: '%',
    decimals: 2,
    label:
      'Execution to success rate. 8 out of 10 times we ideate and execute an ad, it deliver results.'
  }
]

const TESTIMONIALS = [
  {
    quote:
      "I've been a freelance video editor stuck with local clients. Paradox built my personal brand from scratch, be it positioning, content, and everything. In a month, I got an international lead and high-budget leads. Thanks, Team Paradox!",
    author: 'Surya Velmayil — Editor, Screenplay Writer'
  },
  {
    quote:
      'We collaborated with Paradox Agency for content writing and voice-over support for our Vietnam travel campaigns. The storytelling and emotional tone in the voiceovers helped us connect better with our target audience.',
    author: 'MyHanoiTrip — Travel Agency'
  },
  {
    quote:
      'I have been working with the Paradox team for content writing and voice-overs. They deeply focus on quality and final output, flexible to multiple iterations even at 2 a.m. I wish to be a part of them for continuous growth.',
    author: 'Muvidha Styles — Clothing Brand'
  },
  {
    quote:
      'We approached Paradox to run our Meta Ads campaign. Within just 5 days, they hit our 30-day target. By day 30, they had delivered 4x the results we initially aimed for. Paradox is the right choice.',
    author: 'EduPath Consulting Services — Education Consultancy'
  }
]

function ServicesPage() {
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setMouseOffset({ x, y })
  }

  const handleHeroMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 })
  }

  const layerStyle = (depth) => ({
    transform: `translate3d(${mouseOffset.x * depth}px, ${mouseOffset.y * depth * 0.6}px, 0)`
  })

  const prevTestimonial = () =>
    setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const nextTestimonial = () =>
    setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)

  return (
    <div className="sp-page">
      {/* 105px Dark Charcoal Header with multicolor logo + purple START */}
      <SiteHeader theme="services" activePage="services" />

      {/* Dark Hero + 3D Studio Desk Illustration */}
      <section
        className="sp-hero"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        <div className="sp-hero-body">
          <SplitReveal>
            <h1 className="sp-hero-title">Our Services</h1>
          </SplitReveal>
          <SplitReveal delay={100}>
            <p className="sp-hero-subtitle">
              We create brands, build products, and market all things.
            </p>
          </SplitReveal>
        </div>

        <div className="sp-hero-illustration" aria-hidden="true">
          <div className="sp-desk-stage">
            <div className="sp-desk-glow" />

            {/* Aa Typography Block (far left) */}
            <div className="sp-prop sp-prop-aa" style={layerStyle(14)}>
              <span className="sp-aa-text">Aa</span>
            </div>

            {/* Desk Lamp (left) */}
            <div className="sp-prop sp-prop-lamp" style={layerStyle(8)}>
              <div className="sp-lamp-head">
                <div className="sp-lamp-bulb" />
              </div>
              <div className="sp-lamp-arm" />
              <div className="sp-lamp-base" />
            </div>

            {/* Speech Bubble (mid-left) */}
            <div className="sp-prop sp-prop-bubble" style={layerStyle(15)}>
              <div className="sp-bubble-body">
                <span className="sp-bubble-dot" />
                <span className="sp-bubble-dot" />
                <span className="sp-bubble-dot" />
              </div>
              <div className="sp-bubble-tail" />
            </div>

            {/* Main Desktop Monitor (center) */}
            <div className="sp-prop sp-prop-monitor" style={layerStyle(6)}>
              <div className="sp-monitor">
                <div className="sp-monitor-screen">
                  <img
                    src="/images/paradox_logo_horiz_white.png"
                    alt="Paradox"
                    className="sp-monitor-logo"
                  />
                </div>
                <div className="sp-monitor-stand" />
                <div className="sp-monitor-base" />
              </div>
            </div>

            {/* Smartphone (front-left of monitor) */}
            <div className="sp-prop sp-prop-phone" style={layerStyle(18)}>
              <div className="sp-phone-screen">
                <img
                  src="/images/paradox_logo_horiz_white.png"
                  alt="Paradox"
                  className="sp-phone-logo"
                />
              </div>
            </div>

            {/* Credit Card (front-center-right) */}
            <div className="sp-prop sp-prop-card" style={layerStyle(16)}>
              <div className="sp-card-chip" />
              <div className="sp-card-lines">
                <span />
                <span />
              </div>
            </div>

            {/* Padlock (mid-right) */}
            <div className="sp-prop sp-prop-lock" style={layerStyle(13)}>
              <div className="sp-lock-shackle" />
              <div className="sp-lock-body">
                <span className="sp-lock-keyhole" />
              </div>
            </div>

            {/* Laptop (right) */}
            <div className="sp-prop sp-prop-laptop" style={layerStyle(9)}>
              <div className="sp-laptop-lid">
                <div className="sp-laptop-screen">
                  <img
                    src="/images/paradox_logo_horiz_white.png"
                    alt="Paradox"
                    className="sp-laptop-logo"
                  />
                </div>
              </div>
              <div className="sp-laptop-base" />
            </div>

            {/* Camera (far right) */}
            <div className="sp-prop sp-prop-camera" style={layerStyle(17)}>
              <div className="sp-camera-top" />
              <div className="sp-camera-body">
                <div className="sp-camera-lens">
                  <div className="sp-camera-glass" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Agency Intro + 4 Animated KPI Counters */}
      <section className="wdla-sv-intro-section">
        <div className="wdla-container-wide">
          <SplitReveal>
            <p className="wdla-sv-intro-copy">
              Most agencies give you more &mdash; more ads, more posts, more spend. We give you less noise and more signal. Our approach is built on a simple paradox: focus narrows, results expand.
            </p>
          </SplitReveal>

          <div className="wdla-stats-grid">
            {KPI_STATS.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} light />
            ))}
          </div>
        </div>
      </section>

      {/* What We Do + Pure White Cards on Dark Charcoal */}
      <section className="sp-what-section">
        <div className="sp-what-header">
          <HeadlineRule light />
          <SplitReveal>
            <h2 className="sp-what-title">What We Do</h2>
          </SplitReveal>
        </div>

        <div className="sp-cards-grid">
          {SERVICES.map((svc) => (
            <Link to="/start" key={svc.num} className="sp-scard">
              <div className="sp-scard-top">
                <span className="sp-scard-name">{svc.name}</span>
                <span className="sp-scard-arrow">&rarr;</span>
              </div>
              <ul className="sp-scard-list">
                {svc.items.map((item) => (
                  <li key={item} className="sp-scard-item">
                    <span className="sp-scard-dash">&mdash;</span>
                    {item}
                  </li>
                ))}
              </ul>
              <span className="sp-scard-num">{svc.num}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Client Testimonials Slider */}
      <section className="sp-testimonials">
        <div className="sp-testi-inner">
          <div className="sp-testi-quote-ring">
            <span className="sp-testi-quote-icon">&ldquo;</span>
          </div>
          <div className="sp-testi-content">
            <p className="sp-testi-text" key={testimonialIdx}>
              {TESTIMONIALS[testimonialIdx].quote}
            </p>
            <p className="sp-testi-author">{TESTIMONIALS[testimonialIdx].author}</p>
            <div className="sp-testi-dots">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`sp-testi-dot ${i === testimonialIdx ? 'sp-testi-dot--active' : ''}`}
                  onClick={() => setTestimonialIdx(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
          <div className="sp-testi-nav">
            <button className="sp-testi-arrow" onClick={prevTestimonial} aria-label="Previous testimonial">
              &#8963;
            </button>
            <button className="sp-testi-arrow" onClick={nextTestimonial} aria-label="Next testimonial">
              &#8964;
            </button>
          </div>
        </div>
      </section>

      {/* Shared Light Pre-Footer CTA & Black Footer */}
      <PreFooterCTA />
      <SiteFooter />
    </div>
  )
}

export default ServicesPage
