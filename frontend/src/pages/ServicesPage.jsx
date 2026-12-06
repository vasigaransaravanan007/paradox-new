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

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const prevTestimonial = () =>
    setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const nextTestimonial = () =>
    setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)

  return (
    <div className="sp-page">
      {/* 105px Dark Charcoal Header with multicolor logo + purple START */}
      <SiteHeader theme="services" activePage="services" />

      {/* Dark Hero + 3D Studio Desk Illustration */}
      <section className="sp-hero">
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
