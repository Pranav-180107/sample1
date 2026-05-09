import { useState, useEffect } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import SkinAnalyzer from './components/SkinAnalyzer'
import Treatments from './components/Treatments'
import HowItWorks from './components/HowItWorks'
import Doctors from './components/Doctors'
import BeforeAfterGallery from './components/BeforeAfterGallery'
import Testimonials from './components/Testimonials'
import BlogPreview from './components/BlogPreview'
import Membership from './components/Membership'
import LocationBooking from './components/LocationBooking'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'
import OfferStrip from './components/OfferStrip'
import ExitIntentPopup from './components/ExitIntentPopup'
import CookieConsent from './components/CookieConsent'
import FomoPopup from './components/FomoPopup'

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [lang, setLang] = useState<'en' | 'ta'>('en')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    const elements = document.querySelectorAll('.fade-up, .fade-in')
    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light')
  const toggleLang = () => setLang(prev => prev === 'en' ? 'ta' : 'en')

  return (
    <div className="app">
      <OfferStrip lang={lang} />
      <Navbar theme={theme} toggleTheme={toggleTheme} lang={lang} toggleLang={toggleLang} />
      <main>
        <Hero lang={lang} />
        <TrustBar />
        <SkinAnalyzer lang={lang} />
        <Treatments lang={lang} />
        <HowItWorks lang={lang} />
        <Doctors lang={lang} />
        <BeforeAfterGallery lang={lang} />
        <Testimonials />
        <BlogPreview />
        <Membership />
        <LocationBooking lang={lang} />
      </main>
      <Footer />
      <FloatingActions />
      <ExitIntentPopup />
      <CookieConsent />
      <FomoPopup />
    </div>
  )
}

export default App
