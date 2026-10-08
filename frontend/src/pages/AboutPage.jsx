import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const STEPS = [
  {
    name: 'Research and Discovery',
    color: '#0055ff',
    node: [318, 138],
    line: [318, 40],
    flow: 'right',
  },
  {
    name: 'Strategic Positioning',
    color: '#0055ff',
    node: [402, 222],
    line: [402, 120],
    flow: 'right',
  },
  {
    name: 'Planning',
    color: '#a100ff',
    node: [410, 270],
    line: [460, 270],
    flow: 'right',
  },
  {
    name: 'Development',
    color: '#a100ff',
    node: [391, 340],
    line: [391, 460],
    flow: 'right',
  },
  {
    name: 'Testing',
    color: '#ff007f',
    node: [294, 408],
    line: [294, 500],
    flow: 'right',
  },
  {
    name: 'Launch',
    color: '#ff007f',
    node: [200, 391],
    line: [200, 480],
    flow: 'left',
  },
  {
    name: 'Management',
    color: '#ff2d55',
    node: [130, 270],
    line: [70, 270],
    flow: 'left',
  },
  {
    name: 'Collect and Analyze',
    color: '#ff2d55',
    node: [149, 200],
    line: [90, 200],
    flow: 'left',
  },
  {
    name: 'Optimize and Repeat',
    color: '#8e8e93',
    node: [200, 149],
    line: [200, 60],
    flow: 'left',
  }
]

function AboutPage() {
  const [scrolled, setScrolled] = useState(false)
  const [hoveredStep, setHoveredStep] = useState(null)
  const year = new Date().getFullYear()

  useEffect(() => {
    window.scrollTo(0, 0)
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Generate 45 chevron arrows in a circle behind the nodes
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
    <div className={`about-page-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      
      {/* ── Navigation Header (matching ServicesPage logo & nav style) ── */}
      <header className={`sp-nav ${scrolled ? 'sp-nav--scrolled' : ''}`}>
        <Link to="/" className="sp-nav-logo" aria-label="Paradox Home">
          <span className="sp-lb sp-lb1" />
          <span className="sp-lb sp-lb2" />
          <span className="sp-lb sp-lb3" />
          <span className="sp-lb sp-lb4" />
        </Link>
        <nav className="sp-nav-links">
          <Link to="/about" className="sp-nav-item sp-nav-active">About</Link>
          <Link to="/work" className="sp-nav-item">Work</Link>
          <Link to="/services" className="sp-nav-item">Services</Link>
          <Link to="/start" className="sp-nav-cta">Start</Link>
        </nav>
      </header>

      {/* ── Industries Section ── */}
      <section className="about-industries-section">
        <div className="about-industries-container">
          <h2 className="about-industries-title">Industries We Have Worked In</h2>
          <p className="about-industries-list">
            Automotive, Celebrity, Design Professionals, Fashion, Talent, Technology, Real Estate, Health + Beauty, Sports, Film + Music, Creative Services, Live Events, Food + Beverage, Education, Professional Services, Non-Profit + Institutional
          </p>
          <div className="about-industries-image-wrap">
            <img src="/images/la_skyline.jpg" alt="Los Angeles Skyline" className="about-industries-image" />
          </div>
        </div>
      </section>

      {/* ── Main content grid ── */}
      <main className="about-main">
        <div className="about-grid">
          
          {/* Left: Headline & Subtitle */}
          <div className="about-left">
            <h1 className="about-title">
              Think. Create.<br />
              Deploy. Optimize.<br />
              Repeat.
            </h1>
            <p className="about-process-tag" style={{ marginTop: '25px', marginBottom: '0' }}>
              OUR 360° PROCESS
            </p>
          </div>

          {/* Right: Circular Interactive Process Wheel */}
          <div className="about-right">
            <div className="process-wheel-container">
              <svg className="process-svg" viewBox="0 0 540 540">
                {/* Rotating Chevron Track */}
                <g className="chevron-track">
                  {chevrons}
                </g>
                
                {/* Connecting Lines */}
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
                      strokeDasharray={isActive ? "none" : "3,3"}
                      style={{ transition: 'stroke-width 0.25s, stroke-opacity 0.25s' }}
                    />
                  )
                })}
                
                {/* Nodes on Circle */}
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
                      {/* Interactive hover padding circle */}
                      <circle
                        cx={nx}
                        cy={ny}
                        r="18"
                        fill="transparent"
                        style={{ cursor: 'pointer' }}
                      />
                      {/* Visual Node */}
                      <circle
                        cx={nx}
                        cy={ny}
                        r="6.5"
                        fill="#111112"
                        stroke={step.color}
                        strokeWidth="2.2"
                        className="process-node-circle"
                        style={{ color: step.color }}
                      />
                      <circle
                        cx={nx}
                        cy={ny}
                        r="2.2"
                        fill={step.color}
                        pointerEvents="none"
                      />
                    </g>
                  )
                })}
              </svg>

              {/* Absolute HTML Pill Labels overlayed on SVG coordinates */}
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
                      backgroundColor: isActive ? step.color : 'rgba(18, 18, 20, 0.65)',
                      borderColor: isActive ? step.color : 'rgba(255, 255, 255, 0.08)'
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
      </main>

      {/* ── Footer section (matching ServicesPage brand and footer layout) ── */}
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

export default AboutPage
