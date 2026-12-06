import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CASE_STUDIES } from '../data/caseStudies'
import { SiteHeader, SplitReveal, PreFooterCTA, SiteFooter } from '../components/WedesignShared'

function WorkPage() {
  const [selectedStudy, setSelectedStudy] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="wdla-work-page">
      {/* 105px White Header with multicolor logo + pastel yellow START */}
      <SiteHeader theme="work" activePage="work" />

      {/* Masthead on #FFFFFF */}
      <section className="wdla-work-masthead">
        <div className="wdla-work-masthead-inner">
          <SplitReveal>
            <h1 className="wdla-work-xl">Case Studies</h1>
          </SplitReveal>
          <SplitReveal delay={100}>
            <h2 className="wdla-work-sub">
              No matter what size or industry; we will strategize, develop, and optimize the best solution for you.
            </h2>
          </SplitReveal>
          <div className="wdla-work-cta-wrap">
            <Link to="/start" className="wdla-pill-solid">
              Get a Free Quote <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Staggered 2-Column Masonry Portfolio Grid on #FAFAFA */}
      <section className="wdla-work-masonry-section">
        <div className="wdla-work-masonry-grid">
          {CASE_STUDIES.map((study, idx) => (
            <article
              key={study.id}
              className={`wdla-work-card ${idx % 2 === 1 ? 'is-staggered' : ''}`}
              onClick={() => setSelectedStudy(study)}
            >
              <div className="wdla-work-card-media">
                <img src={study.image} alt={study.title} className="wdla-work-card-img" />
              </div>
              <div className="wdla-work-card-meta">
                <span className="wdla-work-card-cat">{study.category}</span>
                <h3 className="wdla-work-card-title">{study.title}</h3>
                <p className="wdla-work-card-result">{study.resultGiven}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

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

      {/* Shared Pre-Footer CTA & Black Footer */}
      <PreFooterCTA />
      <SiteFooter />
    </div>
  )
}

export default WorkPage
