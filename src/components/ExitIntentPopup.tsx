import { useState, useEffect } from 'react'
import { X, Download } from 'lucide-react'
import './ExitIntentPopup.css'

export default function ExitIntentPopup() {
  const [visible, setVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !sessionStorage.getItem('exitPopupShown')) {
        setTimeout(() => setVisible(true), 300)
        sessionStorage.setItem('exitPopupShown', '1')
      }
    }
    // Also show after 45 seconds
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('exitPopupShown')) {
        setVisible(true)
        sessionStorage.setItem('exitPopupShown', '1')
      }
    }, 45000)
    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave)
      clearTimeout(timer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="exit-popup__overlay" onClick={() => setVisible(false)}>
      <div className="exit-popup__modal" onClick={e => e.stopPropagation()}>
        <button className="exit-popup__close" onClick={() => setVisible(false)}><X size={20} /></button>
        <div className="exit-popup__icon">🌿</div>
        <span className="exit-popup__tag label-caps">Wait!</span>
        <h3 className="exit-popup__title">Get Your Free Skin Assessment Report</h3>
        <p className="exit-popup__desc">Before you go — let our AI analyze your skin and send you a free personalized report, reviewed by a dermatologist.</p>
        {done ? (
          <div className="exit-popup__success">
            ✅ Report on its way! Check your inbox.
          </div>
        ) : (
          <form className="exit-popup__form" onSubmit={e => { e.preventDefault(); setDone(true) }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="exit-popup__input"
            />
            <button type="submit" className="btn-primary exit-popup__btn">
              <Download size={16} />
              <span>Send My Free Report</span>
            </button>
          </form>
        )}
        <p className="exit-popup__note">🔒 Zero spam. Your data is private.</p>
      </div>
    </div>
  )
}
