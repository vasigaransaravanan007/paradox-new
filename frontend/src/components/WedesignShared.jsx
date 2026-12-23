import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

export function useInView(threshold = 0.16) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}

export function SplitReveal({ children, className = '', delay = 0 }) {
  const [ref, inView] = useInView(0.14)
  return (
    <div ref={ref} className={`wdla-split-wrap ${inView ? 'is-animated' : ''} ${className}`}>
      <div className="wdla-split-inner" style={{ transitionDelay: `${delay}ms` }}>
        {children}
      </div>
    </div>
  )
}

export function HeadlineRule({ light = false }) {
  const [ref, inView] = useInView(0.2)
  return (
    <div
      ref={ref}
      className={`wdla-headline-rule ${light ? 'is-light' : ''} ${inView ? 'is-animated' : ''}`}
    />
  )
}

export function AnimatedCounter({
  start = 1,
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  formatComma = false,
  label,
  light = false
}) {
  const [ref, inView] = useInView(0.2)
  const [value, setValue] = useState(start)

  useEffect(() => {
    if (!inView) return
    const duration = 2400
    const startTime = performance.now()
    let rafId

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(start + (target - start) * eased)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, start, target])

  const formatted = decimals > 0
    ? value.toFixed(decimals)
    : formatComma
      ? Math.round(value).toLocaleString('en-US')
      : Math.round(value).toString()

  return (
    <div ref={ref} className={`wdla-counter ${light ? 'is-light' : ''}`}>
      <div className="wdla-counter-num">
        {prefix}
        {formatted}
        {suffix}
      </div>
      <div className="wdla-counter-label">{label}</div>
    </div>
  )
}

/**
 * Shared wedesign.la Header supporting all page themes:
 * - 'home': transparent overlay, white logo, white nav, pastel pink START
 * - 'about': transparent overlay, white logo, white nav, light gray START
 * - 'work': white bg, multicolor logo, dark nav, pastel yellow START
 * - 'services': dark charcoal bg, multicolor logo, white nav, vivid purple START
 * - 'contact': white bg, black logo, muted gray nav, solid black START
 */
export function SiteHeader({ theme = 'home', activePage = '' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isOverlay = theme === 'home' || theme === 'about'
  const isDark = theme === 'home' || theme === 'about' || theme === 'services'

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`wdla-header wdla-header--${theme} ${isOverlay ? 'is-overlay' : 'is-solid'} ${menuOpen ? 'is-menu-open' : ''}`}>
      <div className="wdla-header-inner">
        <Link
          to="/"
          className={`wdla-logo wdla-logo--img ${isDark ? 'is-on-dark' : ''}`}
          aria-label="Paradox Home"
          onClick={closeMenu}
        >
          <img
            src={
              isDark
                ? '/images/paradox_logo_horiz_white.png'
                : '/images/paradox_logo_horiz_dark.png'
            }
            alt="Paradox"
            className="wdla-logo-img"
          />
        </Link>

        <button
          type="button"
          className={`wdla-menu-toggle ${isDark ? 'is-on-dark' : ''} ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="wdla-menu-bar" />
          <span className="wdla-menu-bar" />
          <span className="wdla-menu-bar" />
        </button>

        <nav className={`wdla-nav ${menuOpen ? 'is-open' : ''}`}>
          <Link to="/about" className={`wdla-nav-link ${activePage === 'about' ? 'is-active' : ''}`} onClick={closeMenu}>
            About
          </Link>
          <Link to="/work" className={`wdla-nav-link ${activePage === 'work' ? 'is-active' : ''}`} onClick={closeMenu}>
            Work
          </Link>
          <Link to="/services" className={`wdla-nav-link ${activePage === 'services' ? 'is-active' : ''}`} onClick={closeMenu}>
            Services
          </Link>
          <Link to="/start" className={`wdla-topnav-btn wdla-topnav-btn--${theme}`} onClick={closeMenu}>
            Start
          </Link>
        </nav>
      </div>
    </header>
  )
}

export function PreFooterCTA() {
  return (
    <section className="wdla-prefooter">
      <SplitReveal>
        <p className="wdla-prefooter-label">choose your own adventure</p>
      </SplitReveal>
      <Link to="/start" className="wdla-start-btn">START NOW</Link>
    </section>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="wdla-footer">
      <div className="wdla-footer-inner">
        <div className="wdla-footer-brand">
          <Link to="/" className="wdla-footer-logo" aria-label="Paradox Home">
            <img
              src="/images/paradox_logo_horiz_white.png"
              alt="Paradox"
              className="wdla-footer-logo-img"
            />
          </Link>
          <p className="wdla-footer-tag">
            We help brands scale revenue with high-precision lead generation, high-converting copy, and custom automation. Turning contradictions into conversions.
          </p>
        </div>

        <div className="wdla-footer-spacer" />

        <div className="wdla-footer-col">
          <h6 className="wdla-footer-heading">Quick Links</h6>
          <ul className="wdla-footer-list">
            <li><Link to="/" className="wdla-footer-link">Home</Link></li>
            <li><Link to="/about" className="wdla-footer-link">About</Link></li>
            <li><Link to="/services" className="wdla-footer-link">Services</Link></li>
            <li><Link to="/work" className="wdla-footer-link">Work</Link></li>
            <li><Link to="/start" className="wdla-footer-link">Contact</Link></li>
          </ul>
        </div>

        <div className="wdla-footer-col">
          <h6 className="wdla-footer-heading">Latest Works</h6>
          <ul className="wdla-footer-list">
            <li><Link to="/work" className="wdla-footer-link">Taha Media</Link></li>
            <li><Link to="/work" className="wdla-footer-link">Inopro</Link></li>
            <li><Link to="/work" className="wdla-footer-link">Muvidha Styles</Link></li>
            <li><Link to="/work" className="wdla-footer-link">EduPath Consulting</Link></li>
            <li><Link to="/work" className="wdla-footer-link">Surya Velmayil</Link></li>
            <li><Link to="/work" className="wdla-footer-link">Baklava Bay</Link></li>
          </ul>
        </div>

        <div className="wdla-footer-col">
          <h6 className="wdla-footer-heading">Industries</h6>
          <ul className="wdla-footer-list">
            <li><Link to="/start" className="wdla-footer-link">Travel Agency</Link></li>
            <li><Link to="/start" className="wdla-footer-link">Clothing &amp; Apparel</Link></li>
            <li><Link to="/start" className="wdla-footer-link">Educational Consultancy</Link></li>
            <li><Link to="/start" className="wdla-footer-link">Media Agency</Link></li>
            <li><Link to="/start" className="wdla-footer-link">Tech Services</Link></li>
            <li><Link to="/start" className="wdla-footer-link">Sweets &amp; Culinary</Link></li>
          </ul>
        </div>
      </div>

      <div className="wdla-copyright-bar">
        <p className="wdla-copyright">&copy; {year} Paradox Agency. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
