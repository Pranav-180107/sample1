import { useState, useEffect } from 'react'
import { Menu, X, Moon, Sun, Globe } from 'lucide-react'
import './Navbar.css'

interface NavbarProps {
  theme: 'light' | 'dark'
  toggleTheme: () => void
  lang: 'en' | 'ta'
  toggleLang: () => void
}

const navLinks = [
  { label: 'Home', labelTa: 'முகப்பு', href: '#home' },
  { label: 'Treatments', labelTa: 'சிகிச்சைகள்', href: '#treatments' },
  { label: 'Our Doctors', labelTa: 'மருத்துவர்கள்', href: '#doctors' },
  { label: 'About', labelTa: 'பற்றி', href: '#about' },
  { label: 'Blog', labelTa: 'வலைப்பதிவு', href: '#blog' },
  { label: 'Contact', labelTa: 'தொடர்பு', href: '#contact' },
]

export default function Navbar({ theme, toggleTheme, lang, toggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
  }, [mobileOpen])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <a href="#home" className="navbar__logo">
          <div className="navbar__logo-mark">D</div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">Dherma Luxe</span>
            <span className="navbar__logo-sub">Aesthetics</span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="navbar__links">
          {navLinks.map(link => (
            <li key={link.href}>
              <a href={link.href} className="navbar__link">
                {lang === 'en' ? link.label : link.labelTa}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="navbar__actions">
          <button className="navbar__icon-btn" onClick={toggleLang} aria-label="Toggle language" title={lang === 'en' ? 'Switch to Tamil' : 'Switch to English'}>
            <Globe size={18} />
            <span className="label-caps">{lang === 'en' ? 'EN' : 'தமிழ்'}</span>
          </button>
          <button className="navbar__icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a href="#contact" className="btn-primary navbar__cta">
            <span>{lang === 'en' ? 'Book Consultation' : 'ஆலோசனை பதிவு'}</span>
          </a>
          <button className="navbar__hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      <div className={`navbar__mobile-overlay ${mobileOpen ? 'navbar__mobile-overlay--open' : ''}`}>
        <button className="navbar__mobile-close" onClick={() => setMobileOpen(false)}>
          <X size={28} />
        </button>
        <div className="navbar__mobile-logo">
          <span className="navbar__logo-name" style={{color: 'var(--color-secondary)', fontSize: '28px'}}>Dherma Luxe Aesthetics</span>
        </div>
        <ul className="navbar__mobile-links">
          {navLinks.map((link, i) => (
            <li key={link.href} style={{ animationDelay: `${i * 0.08}s` }}>
              <a href={link.href} className="navbar__mobile-link" onClick={() => setMobileOpen(false)}>
                {lang === 'en' ? link.label : link.labelTa}
              </a>
            </li>
          ))}
        </ul>
        <div className="navbar__mobile-bottom">
          <a href="#contact" className="btn-primary" onClick={() => setMobileOpen(false)}>
            <span>{lang === 'en' ? 'Book Consultation' : 'ஆலோசனை பதிவு'}</span>
          </a>
          <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
            <button className="navbar__icon-btn" style={{color:'var(--color-secondary)'}} onClick={toggleLang}>
              <Globe size={18} />
              <span className="label-caps">{lang === 'en' ? 'EN' : 'தமிழ்'}</span>
            </button>
            <button className="navbar__icon-btn" style={{color:'var(--color-secondary)'}} onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
