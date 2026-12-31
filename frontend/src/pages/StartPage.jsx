import React, { useState, useEffect, useRef } from 'react'
import { SiteHeader, SplitReveal, SiteFooter } from '../components/WedesignShared'

const PROJECT_TYPES = [
  'STRATEGY',
  'BRANDING',
  'CREATIVE',
  'WEB',
  'ECOMMERCE',
  'MARKETING',
  'ADVERTISING',
  'SOCIAL MEDIA',
  'VIDEO',
  'CRM',
  'OTHER'
]

function StartPage() {
  const [selectedPath, setSelectedPath] = useState(null)
  const [selectedTypes, setSelectedTypes] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    details: ''
  })
  const revealRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleSelectPath = (path) => {
    setSelectedPath(path)
    setSubmitted(false)
    setTimeout(() => {
      revealRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  const toggleProjectType = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="wdla-contact-page">
      {/* 105px White Header with black logo + solid black START */}
      <SiteHeader theme="contact" activePage="start" />

      {/* Section Header */}
      <section className="wdla-contact-header">
        <SplitReveal>
          <p className="wdla-prefooter-label">choose your own adventure</p>
        </SplitReveal>
      </section>

      {/* Two Interactive Adventure Cards */}
      <section className="wdla-adventure-section">
        <div className="wdla-adventure-grid">
          <button
            type="button"
            className={`wdla-adventure-card ${selectedPath === 'unsure' ? 'is-selected' : ''}`}
            onClick={() => handleSelectPath('unsure')}
          >
            <div
              className="wdla-adventure-bg"
              style={{ backgroundImage: "url('/images/start_unsure.jpg')" }}
            />
            <div className="wdla-adventure-scrim" />
            <span className="wdla-adventure-title">I&apos;m Not Sure Where to Start</span>
          </button>

          <button
            type="button"
            className={`wdla-adventure-card ${selectedPath === 'ready' ? 'is-selected' : ''}`}
            onClick={() => handleSelectPath('ready')}
          >
            <div
              className="wdla-adventure-bg"
              style={{ backgroundImage: "url('/images/start_ready.jpg')" }}
            />
            <div className="wdla-adventure-scrim" />
            <span className="wdla-adventure-title">I Know Where To Start and Why</span>
          </button>
        </div>
      </section>

      {/* Interactive #reveal Intake Drawer */}
      {selectedPath && (
        <section ref={revealRef} id="reveal" className="wdla-reveal-section">
          <div className="wdla-reveal-inner">
            <div className="wdla-reveal-head">
              <h2 className="wdla-h2">
                {selectedPath === 'unsure'
                  ? 'Not sure where to start?'
                  : 'I know where to start and why'}
              </h2>
              <p className="wdla-reveal-sub">
                Share your current marketing spend and goals. We&apos;ll audit your funnel and show you exactly where you&apos;re leaving money on the table.
              </p>
            </div>

            <div className="wdla-reveal-columns">
              <div className="wdla-reveal-left">
                {selectedPath === 'unsure' ? (
                  <>
                    <h4 className="wdla-reveal-col-title">Do any of these sound familiar?</h4>
                    <ul className="wdla-reveal-bullets">
                      <li>&mdash; Your brand creative isn&apos;t converting into qualified pipeline</li>
                      <li>&mdash; Ad spend is rising while CPMs and acquisition costs creep up</li>
                      <li>&mdash; Your social channels get reach, not booked calls or revenue</li>
                      <li>&mdash; Leads slip through the cracks without CRM or AI follow-up</li>
                      <li>&mdash; You want a focused strategy instead of more noise</li>
                    </ul>
                  </>
                ) : (
                  <>
                    <h4 className="wdla-reveal-col-title">
                      Already in the middle of a project or ready to scale?
                    </h4>
                    <p className="wdla-reveal-copy">
                      We combine high-precision media buying, short-form content engines, and custom CRM automation so every stage from first impression to booked call is owned end-to-end.
                    </p>
                  </>
                )}

                <h4 className="wdla-reveal-col-title">Why choose us?</h4>
                <p className="wdla-reveal-copy">
                  70%+ brand visibility lift, 340% average ROI increase, and an 83.33% execution-to-success rate across paid and organic growth systems.
                </p>
              </div>

              <div className="wdla-reveal-right">
                <h4 className="wdla-reveal-col-title">Next steps:</h4>

                {submitted ? (
                  <div className="wdla-form-success">
                    <h3>Inquiry Received</h3>
                    <p>
                      Thanks, {formData.name}. Our team will review your goals and reach out from{' '}
                      <strong>paradoxagencyoffl@gmail.com</strong>.
                    </p>
                  </div>
                ) : (
                  <form className="wdla-contact-form" onSubmit={handleSubmit}>
                    <div className="wdla-form-row">
                      <input
                        type="text"
                        required
                        placeholder="Name*"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email*"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="wdla-form-row">
                      <input
                        type="text"
                        required
                        placeholder="Company*"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                      <input
                        type="text"
                        placeholder="Website"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      />
                    </div>

                    {selectedPath === 'ready' && (
                      <div className="wdla-project-types">
                        <span className="wdla-project-types-label">
                          Project Type (select all that apply)
                        </span>
                        <div className="wdla-project-types-grid">
                          {PROJECT_TYPES.map((type) => (
                            <label key={type} className="wdla-type-checkbox">
                              <input
                                type="checkbox"
                                checked={selectedTypes.includes(type)}
                                onChange={() => toggleProjectType(type)}
                              />
                              <span>{type}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    <textarea
                      rows={4}
                      placeholder="Share some more details"
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    />

                    <button type="submit" className="wdla-form-submit">
                      Send
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Quick Chat / Schedule a Call Band (#FAFAFA) */}
      <section className="wdla-quickchat-section">
        <h2 className="wdla-quickchat-title">Or just want a quick chat?</h2>
        <button
          type="button"
          className="wdla-pill-solid"
          onClick={() => setShowScheduleModal(true)}
        >
          Schedule a Call
        </button>
      </section>

      {showScheduleModal && (
        <div className="case-modal-backdrop" onClick={() => setShowScheduleModal(false)}>
          <div className="wdla-schedule-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="case-modal-close"
              onClick={() => setShowScheduleModal(false)}
              aria-label="Close scheduling dialog"
            >
              &times;
            </button>
            <h3>Schedule a Discovery Call</h3>
            <p>
              Reach our founders directly or book a 15-minute strategy audit.
            </p>
            <div className="wdla-schedule-links">
              <a href="mailto:paradoxagencyoffl@gmail.com" className="wdla-pill-solid">
                paradoxagencyoffl@gmail.com
              </a>
              <a
                href="https://instagram.com/paradoxagency.in"
                target="_blank"
                rel="noreferrer"
                className="wdla-pill-outline"
              >
                @paradoxagency.in
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Black Footer (No Pre-Footer CTA on Contact page, matching wedesign.la/contact/) */}
      <SiteFooter />
    </div>
  )
}

export default StartPage
