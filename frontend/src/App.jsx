import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HeroPage from './pages/HeroPage'
import AboutPage from './pages/AboutPage'
import WorkPage from './pages/WorkPage'
import ServicesPage from './pages/ServicesPage'
import StartPage from './pages/StartPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/start" element={<StartPage />} />
      </Routes>
    </Router>
  )
}

export default App
