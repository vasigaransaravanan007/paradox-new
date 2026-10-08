import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const FALLBACK_DATA = {
  subtitle: "every brand needs a story",
  title: "WHAT'S YOURS?",
  navItems: ["ABOUT", "WORK", "SERVICES"],
  navBtnText: "START",
  heroBtnText: "START NOW"
}

const CASE_STUDIES = [
  {
    id: "myhanoitrip",
    title: "MYHANOITRIP.COM",
    category: "TRAVEL AGENCY",
    image: "/images/case_study_vietnam.jpg"
  },
  {
    id: "muvidha-styles",
    title: "Muvidha Styles",
    category: "Clothing Brand",
    image: "/images/case_study_muvidha.jpg"
  },
  {
    id: "baklava-bay",
    title: "Baklava Bay",
    category: "Arabic Sweet Brand",
    image: "/images/case_study_baklava.jpg"
  }
]

const SERVICES_DATA = [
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

function HeroPage() {
  const [data, setData] = useState(FALLBACK_DATA)
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    fetch('http://localhost:8085/api/hero-data')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then(fetchedData => {
        setData({
          ...fetchedData,
          subtitle: "every brand needs a story" // Ensure lowercase
        })
      })
      .catch(error => {
        console.warn('Backend API is not reachable, using offline fallbacks:', error.message)
      })
  }, [])

  // Smooth mouse-parallax tracking for the background image layer
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientWidth, clientHeight } = document.documentElement
      const x = (e.clientX / clientWidth - 0.5) * 5 // Max 5px drift for maximum sharpness
      const y = (e.clientY / clientHeight - 0.5) * 5
      setParallaxOffset({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Track window scroll position to drive dynamic text parallax below the fold
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % CASE_STUDIES.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length)
  }

  // Compute text scroll translation relative to the hero fold height (approx 800px fallback)
  const innerHeight = window.innerHeight || 800
  const textTranslateY = (scrollY - innerHeight) * -0.25

  return (
    <>
      <div className="hero-container">
        {/* Absolute positioned background image layer with mouse parallax translation */}
        <div 
          className="hero-background"
          style={{
            transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`,
            transition: 'transform 0.25s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
        ></div>

        {/* Navigation Header */}
        <header className="hero-header">
          <nav className="nav-menu">
            {data.navItems.map((item, idx) => (
              <Link key={idx} to={`/${item.toLowerCase()}`} className="nav-item">
                {item}
              </Link>
            ))}
            <Link to="/start" className="nav-btn-start">
              {data.navBtnText}
            </Link>
          </nav>
        </header>

        {/* Main Hero Body Content (Split Composition - left-aligned) */}
        <main className="hero-content">
          <p className="hero-subtitle">{data.subtitle}</p>
          <h1 className="hero-title">{data.title}</h1>
          <Link to="/start" className="hero-btn-start-now">
            {data.heroBtnText}
          </Link>
        </main>
      </div>

      {/* Scroll Down Page (Social Media Leadgen Agency Section) */}
      <section className="info-section">
        <div 
          className="info-content"
          style={{
            transform: `translateY(${textTranslateY}px)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          {/* Status Badge with flickering red light */}
          <div className="tagline-badge">
            <span className="red-dot"></span>
            <span className="info-tagline">SOCIAL MEDIA LEADGEN AGENCY</span>
          </div>

          <p className="info-paragraph">
            At Paradox, we build digital experiences that demand attention and drive growth.<br />
            We believe in a simple contradiction: that the most impactful creative is backed by the most precise systems.<br />
            We make your brand impossible to ignore.
          </p>
          <div className="info-actions">
            <Link to="/portfolio" className="info-btn-outline">
              View Portfolio <span className="arrow">→</span>
            </Link>
            <Link to="/quote" className="info-btn-solid">
              GET A FREE QUOTE <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Case Studies Section (Horizontal Slider Layout) */}
      <section className="case-studies-section">
        <div className="cases-header">
          <h2 className="cases-title">Featured Case Studies</h2>
          <div className="cases-controls">
            <button className="control-btn" onClick={prevSlide} aria-label="Previous Project">
              <span className="arrow-left"></span>
            </button>
            <button className="control-btn" onClick={nextSlide} aria-label="Next Project">
              <span className="arrow-right"></span>
            </button>
          </div>
        </div>

        <div className="cases-slider-container">
          <div 
            className="cases-slider-track"
            style={{
              transform: `translateX(-${currentSlide * 52}vw)`,
              transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)'
            }}
          >
            {CASE_STUDIES.map((study, idx) => (
              <div 
                key={study.id} 
                className={`case-card ${idx === currentSlide ? 'active' : ''}`}
              >
                <div className="case-image-wrapper">
                  <img src={study.image} alt={study.title} className="case-image" />
                </div>
                <div className="case-info">
                  <span className="case-category">{study.category}</span>
                  <Link to={`/work/${study.id}`} className="case-link">
                    {study.title}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Footer Section */}
      <FooterSection />
    </>
  )
}

function ServicesSection() {
  return (
    <section className="sv-section">
      {/* Section heading */}
      <h2 className="sv-heading">Services</h2>

      {/* 2-column card grid */}
      <div className="sv-grid">
        {SERVICES_DATA.map((svc) => (
          <Link to="/start" key={svc.num} className="sv-card">
            <div className="sv-card-top">
              <span className="sv-card-name">{svc.name}</span>
              <span className="sv-card-arrow">→</span>
            </div>
            <ul className="sv-card-list">
              {svc.items.map((item) => (
                <li key={item} className="sv-card-item">
                  <span className="sv-dash">—</span>
                  {item}
                </li>
              ))}
            </ul>
            <span className="sv-card-num">{svc.num}</span>
          </Link>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="sv-cta-wrap">
        <p className="sv-cta-label">choose your own adventure</p>
        <Link to="/start" className="sv-start-btn">START NOW</Link>
      </div>
    </section>
  )
}

function FooterSection() {
  const year = new Date().getFullYear()
  return (
    <footer className="ft-footer">
      <div className="ft-inner">
        {/* Left: Logo + tagline */}
        <div className="ft-brand">
          <div className="ft-logo">
            <span className="ft-logo-bar ft-bar1"></span>
            <span className="ft-logo-bar ft-bar2"></span>
            <span className="ft-logo-bar ft-bar3"></span>
            <span className="ft-logo-bar ft-bar4"></span>
          </div>
          <p className="ft-tagline">
            Paradox is a social media leadgen agency that makes your brand{' '}
            <span className="ft-tagline-highlight">impossible to ignore</span>{' '}
            and impossible to forget.
          </p>
        </div>

        {/* Right: 3 link columns */}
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
              <li><Link to="/start" className="ft-link">Automotive</Link></li>
              <li><Link to="/start" className="ft-link">Film & Media</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="ft-bottom">
        <p className="ft-copy">&copy; {year} Paradox. All Rights Reserved.</p>
        <p className="ft-made">Made with precision in Los Angeles.</p>
      </div>
    </footer>
  )
}

export default HeroPage
