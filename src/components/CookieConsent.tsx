import { useState } from 'react'
import { X, Cookie } from 'lucide-react'
import './CookieConsent.css'

export default function CookieConsent() {
  const [visible, setVisible] = useState(() => !localStorage.getItem('cookieConsent'))

  const accept = () => { localStorage.setItem('cookieConsent', '1'); setVisible(false) }
  const decline = () => { localStorage.setItem('cookieConsent', '0'); setVisible(false) }

  if (!visible) return null

  return (
    <div className="cookie-banner">
      <div className="cookie-banner__inner">
        <div className="cookie-banner__icon"><Cookie size={22} /></div>
        <div className="cookie-banner__text">
          <strong>We use cookies</strong> to enhance your experience, analyze site traffic, and personalize content.
          By continuing, you agree to our <a href="#">Privacy Policy</a> (DPDP compliant).
        </div>
        <div className="cookie-banner__actions">
          <button className="cookie-banner__decline" onClick={decline}>Decline</button>
          <button className="btn-primary cookie-banner__accept" onClick={accept}>
            <span>Accept All</span>
          </button>
        </div>
        <button className="cookie-banner__close" onClick={decline}><X size={16} /></button>
      </div>
    </div>
  )
}
