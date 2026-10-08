import React from 'react'
import { Link } from 'react-router-dom'

function StartPage() {
  return (
    <div style={containerStyle}>
      <div style={overlayStyle}></div>
      <div style={contentStyle}>
        <h1 style={titleStyle}>START NOW</h1>
        <p style={textStyle}>Take the first step. Let's collaborate to build something amazing that stands out from the competition. Tell us your goals and let's begin.</p>
        <Link to="/" style={btnStyle}>BACK TO HOME</Link>
      </div>
    </div>
  )
}

const containerStyle = {
  position: 'relative',
  width: '100vw',
  height: '100vh',
  backgroundImage: "url('/bg.jpg')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Montserrat, sans-serif'
}

const overlayStyle = {
  position: 'absolute',
  inset: 0,
  background: 'rgba(15, 23, 42, 0.75)',
  zIndex: 1
}

const contentStyle = {
  position: 'relative',
  zIndex: 10,
  textAlign: 'center',
  maxWidth: '600px',
  padding: '20px'
}

const titleStyle = {
  fontSize: '3rem',
  fontWeight: '800',
  color: '#ffffff',
  marginBottom: '20px',
  letterSpacing: '0.1em'
}

const textStyle = {
  fontSize: '1.1rem',
  color: 'rgba(255, 255, 255, 0.8)',
  lineHeight: '1.6',
  marginBottom: '40px'
}

const btnStyle = {
  fontSize: '0.9rem',
  fontWeight: '600',
  color: '#453207',
  backgroundColor: '#fdd870',
  textDecoration: 'none',
  letterSpacing: '0.15em',
  padding: '14px 28px',
  borderRadius: '4px',
  boxShadow: '0 4px 14px rgba(253, 216, 112, 0.25)',
  transition: 'all 0.2s ease'
}

export default StartPage
