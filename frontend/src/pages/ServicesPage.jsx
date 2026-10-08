import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const SERVICES = [
  {
    num: '01',
    name: 'Strategy',
    items: ['Brand & SEO Audit', 'Market Research', 'Product Launch', 'Data Analysis', 'Marketing Campaigns']
  },
  {
    num: '02',
    name: 'Branding',
    items: ['Naming & Positioning', 'Identity & Mark', 'Brand Guidelines', 'Brand Architecture', 'Visual Concepts']
  },
  {
    num: '03',
    name: 'Creative',
    items: ['Creative Direction', 'Icons & Illustration', 'Graphic & 3D Design', 'Video Production & Editing', 'Web & Mobile App Design']
  },
  {
    num: '04',
    name: 'Social Media',
    items: ['Content Calendar', 'Content Production', 'Channel Optimization', 'Community Management', 'Growth Tracking']
  },
  {
    num: '05',
    name: 'Development',
    items: ['UI & UX Design', 'Web & Mobile', 'eCommerce', 'Funnel Optimization', 'Conversion & Audience Tracking']
  },
  {
    num: '06',
    name: 'Promotional',
    items: ['Photography & Filming', 'Product Placement', 'Brand Sponsorships', 'Contests & Giveaways', 'Live Events']
  },
  {
    num: '07',
    name: 'Marketing',
    items: ['Full-Service', 'Content & Copywriting', 'Email & SMS', 'Affiliate & Influencer', 'SEO & Press Releases']
  },
  {
    num: '08',
    name: 'Advertising',
    items: ['Campaign Optimization', 'PPC & SEM', 'Paid Social', 'Display, Video & Retargeting', 'Multi-Channel & Device']
  }
]

const TESTIMONIALS = [
  {
    quote: "Paradox brings a fresh perspective to every project, sparking new ideas that really resonate. With a small team on our end, their blend of tech know-how and marketing savvy is invaluable. It's not just about getting things done — it's about crafting strategies that really hit the mark, and they consistently deliver.",
    author: 'SVP of Growth — Leading Jewelry / Fashion Brand'
  },
  {
    quote: "Working with Paradox transformed our social media presence completely. They understood our brand voice from day one and built a content engine that has driven real, measurable growth. Our lead generation is up 3x since we started.",
    author: 'VP of Marketing — Entertainment Company'
  },
  {
    quote: "The team at Paradox is exceptional. They don't just execute campaigns — they think like partners. Every decision is grounded in data and driven by results. Highly recommend to any brand serious about growth.",
    author: 'CEO — Travel & Hospitality Brand'
  }
]

function ServicesPage() {
  const [scrolled, setScrolled] = useState(false)
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const year = new Date().getFullYear()

  useEffect(() => {
    window.scrollTo(0, 0)
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const prevTestimonial = () =>
    setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const nextTestimonial = () =>
    setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)

  return (
    <div className="sp-page">

      {/* ── Navigation ── */}
      <header className={`sp-nav ${scrolled ? 'sp-nav--scrolled' : ''}`}>
        <Link to="/" className="sp-nav-logo" aria-label="Paradox Home">
          <span className="sp-lb sp-lb1" />
          <span className="sp-lb sp-lb2" />
          <span className="sp-lb sp-lb3" />
          <span className="sp-lb sp-lb4" />
        </Link>
        <nav className="sp-nav-links">
          <Link to="/about" className="sp-nav-item">About</Link>
          <Link to="/work" className="sp-nav-item">Work</Link>
          <Link to="/services" className="sp-nav-item sp-nav-active">Services</Link>
          <Link to="/start" className="sp-nav-cta">Start</Link>
        </nav>
      </header>

      {/* ── Hero ── dark charcoal, centered title + subtitle */}
      <section className="sp-hero">
        <div className="sp-hero-body">
          <h1 className="sp-hero-title">Our Services</h1>
          <p className="sp-hero-subtitle">
            We build brands, grow audiences, and drive measurable results.
          </p>
        </div>
        {/* Decorative 3D-style monitor illustration using pure CSS */}
        <div className="sp-hero-illustration" aria-hidden="true">
          <div className="sp-monitor">
            <div className="sp-monitor-screen">
              <div className="sp-monitor-bars">
                <span className="sp-mbar sp-mbar1" />
                <span className="sp-mbar sp-mbar2" />
                <span className="sp-mbar sp-mbar3" />
                <span className="sp-mbar sp-mbar4" />
                <span className="sp-mbar sp-mbar5" />
              </div>
            </div>
            <div className="sp-monitor-stand" />
            <div className="sp-monitor-base" />
          </div>
        </div>
      </section>

      {/* ── What We Do + Cards ── dark bg, cream cards */}
      <section className="sp-what-section">
        <div className="sp-what-header">
          <div className="sp-what-line" />
          <h2 className="sp-what-title">What We Do</h2>
        </div>

        <div className="sp-cards-grid">
          {SERVICES.map((svc) => (
            <div key={svc.num} className="sp-scard">
              <div className="sp-scard-top">
                <span className="sp-scard-name">{svc.name}</span>
                <span className="sp-scard-arrow">→</span>
              </div>
              <ul className="sp-scard-list">
                {svc.items.map((item) => (
                  <li key={item} className="sp-scard-item">
                    <span className="sp-scard-dash">—</span>
                    {item}
                  </li>
                ))}
              </ul>
              <span className="sp-scard-num">{svc.num}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ── dark charcoal, quote + up/down nav */}
      <section className="sp-testimonials">
        <div className="sp-testi-inner">
          <div className="sp-testi-quote-icon">"</div>
          <div className="sp-testi-content">
            <p className="sp-testi-text" key={testimonialIdx}>
              {TESTIMONIALS[testimonialIdx].quote}
            </p>
            <p className="sp-testi-author">
              {TESTIMONIALS[testimonialIdx].author}
            </p>
            {/* Dot indicators */}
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
          {/* Up / Down nav arrows */}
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

      {/* ── CTA ── light gray, centered */}
      <section className="sp-cta-section">
        <p className="sp-cta-tagline">choose your own adventure</p>
        <Link to="/start" className="sp-cta-button">START NOW</Link>
      </section>

      {/* ── Footer ── */}
      <footer className="sp-footer">
        <div className="sp-footer-inner">
          <div className="sp-footer-brand">
            <div className="sp-footer-logo">
              <span className="ft-logo-bar ft-bar1" />
              <span className="ft-logo-bar ft-bar2" />
              <span className="ft-logo-bar ft-bar3" />
              <span className="ft-logo-bar ft-bar4" />
            </div>
            <p className="sp-footer-tag">
              Paradox is a social media leadgen agency that makes your brand{' '}
              <span className="ft-tagline-highlight">impossible to ignore.</span>
            </p>
          </div>
          <div className="ft-cols">
            <div className="ft-col">
              <h4 className="ft-col-title">Quick Links</h4>
              <ul className="ft-col-list">
                <li><Link to="/" className="ft-link">Home</Link></li>
                <li><Link to="/about" className="ft-link">About</Link></li>
                <li><Link to="/services" className="ft-link">Services</Link></li>
                <li><Link to="/work" className="ft-link">Work</Link></li>
                <li><Link to="/start" className="ft-link">Contact</Link></li>
              </ul>
            </div>
            <div className="ft-col">
              <h4 className="ft-col-title">Latest Works</h4>
              <ul className="ft-col-list">
                <li><Link to="/work/myhanoitrip" className="ft-link">MyHanoiTrip.com</Link></li>
                <li><Link to="/work/studio-designer" className="ft-link">Studio Designer</Link></li>
                <li><Link to="/work/brand-activation" className="ft-link">Brand Activation</Link></li>
                <li><Link to="/start" className="ft-link">View All Work</Link></li>
              </ul>
            </div>
            <div className="ft-col">
              <h4 className="ft-col-title">Industries</h4>
              <ul className="ft-col-list">
                <li><Link to="/start" className="ft-link">Travel & Tourism</Link></li>
                <li><Link to="/start" className="ft-link">eCommerce</Link></li>
                <li><Link to="/start" className="ft-link">Professional Services</Link></li>
                <li><Link to="/start" className="ft-link">Food & Beverage</Link></li>
                <li><Link to="/start" className="ft-link">Fashion & Lifestyle</Link></li>
                <li><Link to="/start" className="ft-link">Film & Media</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="ft-bottom">
          <p className="ft-copy">&copy; {year} Paradox. All Rights Reserved.</p>
          <p className="ft-made">Made with precision.</p>
        </div>
      </footer>

    </div>
  )
}

export default ServicesPage
