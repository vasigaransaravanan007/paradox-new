import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CASE_STUDIES } from '../data/caseStudies'
import { SiteHeader, SplitReveal, PreFooterCTA, SiteFooter } from '../components/WedesignShared'

const FALLBACK_DATA = {
  subtitle: 'every brand needs a story',
  title: "WHAT'S YOURS?",
  heroBtnText: 'START NOW'
}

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

const AWARD_SLOTS = [1, 2, 3, 4]

function HeroPage() {
  const [data, setData] = useState(FALLBACK_DATA)
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 })
  const [selectedStudy, setSelectedStudy] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8085/api/hero-data')
      .then((response) => {
        if (!response.ok) throw new Error('Network response was not ok')
        return response.json()
      })
      .then((fetchedData) => {
        setData({
          ...fetchedData,
          subtitle: 'every brand needs a story'
        })
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientWidth, clientHeight } = document.documentElement
      const x = (e.clientX / clientWidth - 0.5) * 5
      const y = (e.clientY / clientHeight - 0.5) * 5
      setParallaxOffset({ x, y })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="wdla-home-page">
      {/* Transparent Overlay Header (wedesign.la Home style) */}
      <SiteHeader theme="home" activePage="home" />

      {/* 1. Full-Bleed Hero Section (100vh) */}
      <div className="hero-container">
        <div
          className="hero-background"
          style={{
            transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`,
            transition: 'transform 0.25s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
        />
        <main className="hero-content">
          <p className="hero-subtitle">{data.subtitle}</p>
          <h1 className="hero-title">{data.title}</h1>
          <Link to="/start" className="hero-btn-start-now">
            {data.heroBtnText}
          </Link>
        </main>
      </div>

      {/* 2. Mission, Dual Pill CTAs & Blank Awards Row (wedesign.la white editorial band) */}
      <section className="wdla-home-mission">
        <div className="wdla-mission-inner">
          <SplitReveal>
            <h6 className="wdla-mission-eyebrow">Where Strategy, Creative, and Systems Intersect</h6>
          </SplitReveal>

          <SplitReveal delay={100}>
            <h1 className="wdla-mission-headline">
              Our mission is clear &mdash; to build digital experiences that demand attention and drive growth. We believe in a simple contradiction: that the most impactful creative is backed by the most precise systems. We make your brand impossible to ignore.
            </h1>
          </SplitReveal>

          <div className="wdla-mission-actions">
            <Link to="/work" className="wdla-pill-outline">
              View Portfolio <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link to="/start" className="wdla-pill-solid">
              Get a Free Quote <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Featured Case Studies Section (Blue Yonder 3D Flip Grid) */}
      <section className="case-studies-section" id="case-studies">
        <div className="cases-header">
          <div>
            <span className="cases-eyebrow">PROVEN RESULTS</span>
            <SplitReveal>
              <h2 className="cases-title">Featured Case Studies</h2>
            </SplitReveal>
          </div>
          <p className="cases-subtitle">
            Hover any card to reveal the strategy and measurable impact behind each brand.
          </p>
        </div>

        <div className="cases-flip-grid">
          {CASE_STUDIES.map((study) => (
            <div key={study.id} className="case-flip-card" tabIndex={0}>
              <div className="case-flip-inner">
                <div className="case-flip-front">
                  <img src={study.image} alt={study.title} className="case-flip-image" />
                  <div className="case-flip-scrim" />
                  <div className="case-flip-front-content">
                    <span className="case-flip-front-cat">{study.category}</span>
                    <h3 className="case-flip-front-title">{study.title}</h3>
                  </div>
                </div>

                <div className="case-flip-back">
                  <div className="case-flip-back-top">
                    <span className="case-flip-back-cat">{study.category}</span>
                    <h3 className="case-flip-back-title">{study.title}</h3>
                    <span className="case-flip-divider" />
                  </div>

                  <div className="case-flip-back-body">
                    <div className="case-flip-detail-block">
                      <span
                        className="case-flip-label"
                        style={{ color: study.accent === '#2563eb' ? '#60a5fa' : '#f87171' }}
                      >
                        WHAT WE DID
                      </span>
                      <p className="case-flip-text">{study.whatWeDid}</p>
                    </div>

                    <div className="case-flip-detail-block">
                      <span className="case-flip-label-muted">RESULT GIVEN</span>
                      <p className="case-flip-result">{study.resultGiven}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="case-flip-btn"
                    style={{ backgroundColor: study.accent }}
                    onClick={() => setSelectedStudy(study)}
                  >
                    VIEW DETAILS <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedStudy && (
          <div className="case-modal-backdrop" onClick={() => setSelectedStudy(null)}>
            <div className="case-modal" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="case-modal-close"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study details"
              >
                &times;
              </button>
              <div className="case-modal-media">
                <img src={selectedStudy.image} alt={selectedStudy.title} />
              </div>
              <div className="case-modal-body">
                <span className="case-modal-cat">{selectedStudy.category}</span>
                <h3 className="case-modal-title">{selectedStudy.title}</h3>
                <div className="case-modal-meta">
                  <div>
                    <span className="case-modal-meta-label">WHAT WE DID</span>
                    <p className="case-modal-meta-val">{selectedStudy.whatWeDid}</p>
                  </div>
                  <div>
                    <span className="case-modal-meta-label">RESULT GIVEN</span>
                    <p className="case-modal-meta-result">{selectedStudy.resultGiven}</p>
                  </div>
                </div>
                <p className="case-modal-desc">{selectedStudy.description}</p>
                <Link to="/start" className="case-modal-cta">
                  START A PROJECT LIKE THIS &rarr;
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 4. Services Grid (wedesign.la white bg + #f8f8f8 cards + underline-hover) */}
      <section className="wdla-home-services">
        <div className="wdla-home-services-inner">
          <SplitReveal>
            <h2 className="wdla-home-services-heading">Services</h2>
          </SplitReveal>

          <div className="wdla-home-sv-grid">
            {SERVICES_DATA.map((svc) => (
              <Link to="/services" key={svc.num} className="wdla-home-sv-card">
                <div className="wdla-home-sv-top">
                  <span className="wdla-home-sv-name">{svc.name}</span>
                  <span className="wdla-home-sv-arrow">&rarr;</span>
                </div>
                <ul className="wdla-home-sv-list">
                  {svc.items.map((item) => (
                    <li key={item} className="wdla-home-sv-item">
                      <span className="sv-dash">&mdash;</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="wdla-home-sv-num">{svc.num}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Shared Pre-Footer CTA & Black Footer */}
      <PreFooterCTA />
      <SiteFooter />
    </div>
  )
}

export default HeroPage
