import React, { useState, useEffect } from 'react'
import {
  SiteHeader,
  SplitReveal,
  HeadlineRule,
  AnimatedCounter,
  PreFooterCTA,
  SiteFooter,
  useInView
} from '../components/WedesignShared'

const STATS = [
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

const AWARD_SLOTS = [
  { id: 'award-1', caption: '' },
  { id: 'award-2', caption: '' },
  { id: 'award-3', caption: '' },
  { id: 'award-4', caption: '' }
]

const CLIENTS = [
  { id: 'edupath', name: 'EduPath', sub: 'Educational Consultant', logo: '/images/clients/edupath.jpg' },
  { id: 'taha', name: 'Taha Media', sub: 'Media Agency', logo: '/images/clients/taha-media.jpg' },
  { id: 'muvidha', name: 'Muvidha', sub: 'Clothing Brand', logo: '/images/clients/muvidha.jpg' },
  { id: 'myhanoitrip', name: 'MyHanoiTrip.com', sub: 'Travel Agency', logo: '/images/clients/myhanoitrip.jpg' },
  { id: 'inopro', name: 'Inopro', sub: 'Tech Services', logo: '/images/clients/inopro.jpg' },
  { id: 'growai', name: 'GrowAI', sub: 'An Edtech Company', logo: '/images/clients/growai.jpg' },
  { id: 'baklava', name: 'Baklava Bay', sub: 'Sweets & Culinary', logo: '/images/clients/baklava-bay.jpg' },
  { id: 'jafar-bai', name: 'Jafar Bai Biryani', sub: 'Food & Beverage', logo: '/images/clients/jafar-bai.png' },
  { id: 'yamuna-palace', name: 'Yamuna Palace', sub: 'Hospitality', logo: '/images/clients/yamuna-palace.png' },
  { id: 'crystal-services', name: 'Crystal Services', sub: 'Clean · Fresh · Hygienic', logo: '/images/clients/crystal-services.jpg' },
  { id: 'bay-grill', name: 'The BayGrill', sub: 'Food & Beverage', logo: '/images/clients/bay-grill.jpg' },
  { id: 'frozenia', name: 'Frozenia', sub: 'Frozen Foods', logo: '/images/clients/frozenia.png' }
]

const STEPS = [
  { name: 'Research and Discovery', color: '#0055ff', node: [318, 138], line: [318, 40], flow: 'right' },
  { name: 'Strategic Positioning', color: '#0055ff', node: [402, 222], line: [402, 120], flow: 'right' },
  { name: 'Planning', color: '#a100ff', node: [410, 270], line: [460, 270], flow: 'right' },
  { name: 'Development', color: '#a100ff', node: [391, 340], line: [391, 460], flow: 'right' },
  { name: 'Testing', color: '#ff007f', node: [294, 408], line: [294, 500], flow: 'right' },
  { name: 'Launch', color: '#ff007f', node: [200, 391], line: [200, 480], flow: 'left' },
  { name: 'Management', color: '#ff2d55', node: [130, 270], line: [70, 270], flow: 'left' },
  { name: 'Collect and Analyze', color: '#ff2d55', node: [149, 200], line: [90, 200], flow: 'left' },
  { name: 'Optimize and Repeat', color: '#8e8e93', node: [200, 149], line: [200, 60], flow: 'left' }
]

function AboutPage() {
  const [hoveredStep, setHoveredStep] = useState(null)
  const [parallaxRef, maskRevealed] = useInView(0.15)
  const [scrubY, setScrubY] = useState(0)
  const year = new Date().getFullYear()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return
      const rect = parallaxRef.current.getBoundingClientRect()
      const vh = window.innerHeight || 900
      const progress = (vh - rect.top) / (vh + rect.height)
      const clamped = Math.max(0, Math.min(1, progress))
      setScrubY((clamped - 0.5) * -18)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [parallaxRef])

  const chevrons = Array.from({ length: 45 }, (_, i) => {
    const angle = (i * 360) / 45
    return (
      <path
        key={i}
        d="M -3.5,-4.5 L 0,0 L -3.5,4.5"
        fill="none"
        stroke="rgba(255, 255, 255, 0.16)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform={`translate(270, 270) rotate(${angle}) translate(140, 0)`}
      />
    )
  })

  return (
    <div className="wdla-about-page">
      <SiteHeader theme="about" activePage="about" />

      {/* Hero Section (50vh background video + centered two-tier display type) */}
      <section className="wdla-hero">
        <video
          className="wdla-hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/about-crowd.jpg"
        >
          <source src="/videos/about-bg.mp4" type="video/mp4" />
        </video>
        <div className="wdla-hero-overlay" />
        <div className="wdla-hero-content">
          <h1 className="wdla-hero-eyebrow">WHERE IMPACTFUL CREATIVE AND PRECISE SYSTEMS</h1>
          <h2 className="wdla-hero-display">INTERSECT</h2>
        </div>
      </section>

      {/* Section 1: Origin Story + 4 Animated Counters */}
      <section className="wdla-section-white">
        <div className="wdla-container-wide">
          <div className="wdla-origin-wrap">
            <SplitReveal>
              <h3 className="wdla-origin-body">
                We didn&apos;t start as an agency. We started as freelancers &mdash; working independently with brands and founders across the globe. Different people, different time zones, different clients. Over time, our paths crossed, and we realized we all shared the same mindset: results matter more than noise. Instead of working in silos, we came together not to build just another agency, but to build a team that truly understands what moves the needle. Today, we operate as a unified team with one goal: to help brands grow globally &mdash; not just in reach, but in real revenue.
              </h3>
            </SplitReveal>
          </div>

          <div className="wdla-stats-grid">
            {STATS.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Industries & Asymmetric Right-Bleed Mask Reveal + Scrub Parallax */}
      <section className="wdla-section-light">
        <div className="wdla-container-narrow wdla-text-center">
          <HeadlineRule />
          <SplitReveal>
            <h2 className="wdla-h2">Industries We Have Worked In</h2>
          </SplitReveal>
          <SplitReveal delay={120}>
            <p className="wdla-industries-copy">
              Travel Agency, Clothing &amp; Apparel, Educational Consultancy, Video Production &amp; Personal Branding, Sweets &amp; Culinary, Edtech, Media Agency, Tech Services
            </p>
          </SplitReveal>
        </div>

        <div
          ref={parallaxRef}
          className={`wdla-bleed-right ${maskRevealed ? 'is-revealed' : ''}`}
        >
          <div className="wdla-mask-layer wdla-mask-layer-1" />
          <div className="wdla-mask-layer wdla-mask-layer-2" />
          <video
            key="about-industries-bw"
            className="wdla-parallax-img"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/la_skyline.jpg"
            style={{ transform: `translate3d(0, ${scrubY}%, 0) scale(1.1)` }}
          >
            <source src="/videos/about-industries-bw.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Section 3: Our Clients (4-column grid, 8 real clients + 4 blank slots) */}
      <section className="wdla-section-clients">
        <div className="wdla-container-narrow wdla-text-center">
          <HeadlineRule />
          <SplitReveal>
            <h2 className="wdla-h2">Our Clients</h2>
          </SplitReveal>

          <div className="wdla-clients-grid">
            {CLIENTS.map((client) => (
              <div key={client.id} className="wdla-client-cell">
                <div className="wdla-client-logo-wrap">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="wdla-client-logo-img"
                  />
                </div>
                <span className="wdla-client-mark">{client.name}</span>
                <span className="wdla-client-sub">{client.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Our 360° Process (Dark #181818 asymmetric 36% / 64% split) */}
      <section className="wdla-section-process">
        <div className="wdla-process-container">
          <div className="wdla-process-left">
            <SplitReveal>
              <h2 className="wdla-process-title">
                Think. Create.<br />
                Deploy. Optimize.<br />
                Repeat.
              </h2>
            </SplitReveal>
            <SplitReveal delay={120}>
              <h6 className="wdla-process-eyebrow">OUR 360° PROCESS</h6>
            </SplitReveal>
          </div>

          <div className="wdla-process-right">
            <div className="process-wheel-container">
              <svg className="process-svg" viewBox="0 0 540 540">
                <g className="chevron-track">{chevrons}</g>

                {STEPS.map((step, idx) => {
                  const [nx, ny] = step.node
                  const [lx, ly] = step.line
                  const isActive = hoveredStep === idx
                  return (
                    <line
                      key={idx}
                      x1={nx}
                      y1={ny}
                      x2={lx}
                      y2={ly}
                      stroke={step.color}
                      strokeWidth={isActive ? 2.5 : 1}
                      strokeOpacity={isActive ? 1 : 0.3}
                      className="process-line"
                      strokeDasharray={isActive ? 'none' : '3,3'}
                      style={{ transition: 'stroke-width 0.25s, stroke-opacity 0.25s' }}
                    />
                  )
                })}

                {STEPS.map((step, idx) => {
                  const [nx, ny] = step.node
                  const isActive = hoveredStep === idx
                  return (
                    <g
                      key={idx}
                      className={`process-node-group ${isActive ? 'active' : ''}`}
                      onMouseEnter={() => setHoveredStep(idx)}
                      onMouseLeave={() => setHoveredStep(null)}
                      style={{ color: step.color }}
                    >
                      <circle cx={nx} cy={ny} r="18" fill="transparent" style={{ cursor: 'pointer' }} />
                      <circle
                        cx={nx}
                        cy={ny}
                        r="6.5"
                        fill="#181818"
                        stroke={step.color}
                        strokeWidth="2.2"
                        className="process-node-circle"
                        style={{ color: step.color }}
                      />
                      <circle cx={nx} cy={ny} r="2.2" fill={step.color} pointerEvents="none" />
                    </g>
                  )
                })}
              </svg>

              {STEPS.map((step, idx) => {
                const [anchorX, anchorY] = step.line
                const leftPct = (anchorX / 540) * 100
                const topPct = (anchorY / 540) * 100
                const isActive = hoveredStep === idx

                return (
                  <div
                    key={idx}
                    className={`process-pill flow-${step.flow} ${isActive ? 'active' : ''}`}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      backgroundColor: isActive ? step.color : 'rgba(24, 24, 24, 0.85)',
                      borderColor: isActive ? step.color : 'rgba(255, 255, 255, 0.12)'
                    }}
                    onMouseEnter={() => setHoveredStep(idx)}
                    onMouseLeave={() => setHoveredStep(null)}
                  >
                    <span
                      className="process-pill-circle"
                      style={{
                        border: `1.5px solid ${step.color}`,
                        backgroundColor: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.05)'
                      }}
                    >
                      <span className="process-pill-dot" style={{ backgroundColor: step.color }} />
                    </span>
                    <span style={{ color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.85)' }}>
                      {step.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <PreFooterCTA />
      <SiteFooter />
    </div>
  )
}

export default AboutPage
