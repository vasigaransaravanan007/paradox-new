import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { CASE_STUDIES } from '../data/caseStudies'
import { SiteHeader, SplitReveal, PreFooterCTA, SiteFooter } from '../components/WedesignShared'

const FALLBACK_DATA = {
  subtitle: 'every brand has a summit',
  title: "WE'LL GET YOU THERE.",
  heroBtnText: 'START NOW'
}

const SERVICES_DATA = [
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

function HeroPage() {
  const [data, setData] = useState(FALLBACK_DATA)
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 })
  const [selectedStudy, setSelectedStudy] = useState(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [casesRevealed, setCasesRevealed] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const casesSectionRef = useRef(null)
  const dragStartX = useRef(0)
  const didDrag = useRef(false)

  useEffect(() => {
    fetch('http://localhost:8085/api/hero-data')
      .then((response) => {
        if (!response.ok) throw new Error('Network response was not ok')
        return response.json()
      })
      .then((fetchedData) => {
        setData({
          ...fetchedData,
          subtitle: fetchedData.subtitle || FALLBACK_DATA.subtitle,
          title: fetchedData.title || FALLBACK_DATA.title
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

  // Trigger wedesign.la-style mask-reveal when Featured Case Studies enters viewport
  useEffect(() => {
    const el = casesSectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCasesRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % CASE_STUDIES.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length)
  }, [])

  // Keyboard arrow navigation when case studies section is in view
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedStudy) return
      const el = casesSectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25
      if (!inView) return
      if (e.key === 'ArrowRight') nextSlide()
      if (e.key === 'ArrowLeft') prevSlide()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nextSlide, prevSlide, selectedStudy])

  // Mouse / touch drag handlers for wedesign.la-style swipe
  const handlePointerDown = (e) => {
    if (e.target.closest('button, a')) return
    setIsDragging(true)
    dragStartX.current = e.clientX
    didDrag.current = false
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    const delta = e.clientX - dragStartX.current
    if (Math.abs(delta) > 6) didDrag.current = true
    setDragOffset(delta)
  }

  const handlePointerUp = () => {
    if (!isDragging) return
    setIsDragging(false)
    if (dragOffset < -60) {
      nextSlide()
    } else if (dragOffset > 60) {
      prevSlide()
    }
    setDragOffset(0)
  }

  const activeStudy = CASE_STUDIES[currentSlide]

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

      {/* 2. Second Slide — Growth is a climb */}
      <section className="wdla-home-mission">
        <div className="wdla-mission-inner">
          <SplitReveal>
            <h6 className="wdla-mission-eyebrow">
              Growth is a climb, and the right guide makes all the difference.
            </h6>
          </SplitReveal>

          <SplitReveal delay={100}>
            <h1 className="wdla-mission-headline">
              Every brand has a different route. We map the terrain, build the marketing system your brand needs to reach the top. From the first click to the closed deal, we&rsquo;re with you, so the climb ends at the summit, not halfway.
            </h1>
          </SplitReveal>

          <div className="wdla-mission-actions">
            <a href="#case-studies" className="wdla-pill-outline">
              View Portfolio <span aria-hidden="true">&rarr;</span>
            </a>
            <Link to="/start" className="wdla-pill-solid">
              Get a Free Quote <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Proven Results / Featured Case Studies (wedesign.la Centered Slider + Mask Reveal + Parallax) */}
      <section
        ref={casesSectionRef}
        className={`wdla-cases-section ${casesRevealed ? 'is-revealed' : ''}`}
        id="case-studies"
        style={{ backgroundColor: activeStudy.bgColor }}
      >
        <div className="wdla-cases-header">
          <div>
            <span className="wdla-cases-eyebrow">PROVEN RESULTS</span>
            <SplitReveal>
              <h2 className="wdla-cases-title">Featured Case Studies</h2>
            </SplitReveal>
          </div>

          <div className="wdla-cases-controls">
            <span className="wdla-cases-counter">
              {String(currentSlide + 1).padStart(2, '0')} / {String(CASE_STUDIES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="wdla-control-btn"
              onClick={prevSlide}
              aria-label="Previous Project"
            >
              <span className="wdla-arrow-left" />
            </button>
            <button
              type="button"
              className="wdla-control-btn"
              onClick={nextSlide}
              aria-label="Next Project"
            >
              <span className="wdla-arrow-right" />
            </button>
          </div>
        </div>

        <div
          className={`wdla-cases-viewport ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <div
            className="wdla-cases-track"
            style={{
              transform: `translate3d(calc(50% - var(--slide-w) / 2 - ${currentSlide} * (var(--slide-w) + var(--slide-gap)) + ${dragOffset}px), 0, 0)`,
              transition: isDragging ? 'none' : 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {CASE_STUDIES.map((study, idx) => {
              const offset = idx - currentSlide
              const isActive = idx === currentSlide
              const parallaxX = offset === 0 ? '0%' : offset > 0 ? '-18%' : '18%'

              return (
                <article
                  key={study.id}
                  className={`wdla-case-slide ${isActive ? 'is-active' : 'is-inactive'}`}
                  onClick={() => {
                    if (didDrag.current) return
                    if (isActive) {
                      setSelectedStudy(study)
                    } else {
                      setCurrentSlide(idx)
                    }
                  }}
                >
                  <div className="wdla-case-image-frame">
                    <div className="wdla-mask-layer-1">
                      <div className="wdla-mask-layer-2">
                        <div
                          className="wdla-case-parallax"
                          style={{
                            transform: `translate3d(${parallaxX}, 0, 0)`,
                            transition: isDragging ? 'none' : 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)'
                          }}
                        >
                          <img
                            src={study.image}
                            alt={study.title}
                            className="wdla-case-img"
                            draggable={false}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="wdla-case-meta">
                    <span className="wdla-case-cat">{study.category}</span>
                    <h3 className="wdla-case-name">{study.title}</h3>
                    <p className="wdla-case-result">{study.resultGiven}</p>
                  </div>
                </article>
              )
            })}
          </div>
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

      {/* 4. Services Grid (Brand · Reach · Systems) */}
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
