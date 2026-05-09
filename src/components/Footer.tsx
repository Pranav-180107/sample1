import { useState } from 'react'
import { X as XIcon, Send } from 'lucide-react'
import './Footer.css'



export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="footer" id="footer">
      <div className="footer__top">
        <div className="container footer__top-inner">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-mark">D</div>
              <div>
                <div className="footer__logo-name">Dherma Luxe Aesthetics</div>
                <div className="footer__logo-tagline">Science-Backed Glow with Tamil Nadu Roots</div>
              </div>
            </div>
            <p className="footer__about">
              Chennai's premier doctor-led dermatology and aesthetics clinic. FDA-approved treatments, personalized care, lasting results.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="footer__social" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="footer__social" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
              <a href="#" className="footer__social" aria-label="Twitter/X"><XIcon size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h5 className="footer__col-title">Quick Links</h5>
            {['Home', 'About Us', 'Our Doctors', 'Blog', 'Careers', 'Contact'].map(l => (
              <a key={l} href="#" className="footer__link">{l}</a>
            ))}
          </div>

          {/* Treatments */}
          <div className="footer__col">
            <h5 className="footer__col-title">Treatments</h5>
            {['Skin Rejuvenation', 'Hair Restoration', 'Laser Treatments', 'Botox & Fillers', 'Hair Transplant', 'Glow Membership'].map(l => (
              <a key={l} href="#treatments" className="footer__link">{l}</a>
            ))}
          </div>

          {/* Newsletter */}
          <div className="footer__col footer__newsletter">
            <h5 className="footer__col-title">Skin Tips Newsletter</h5>
            <p className="footer__newsletter-desc">Get free, doctor-curated skin & hair tips for Chennai weather. Monthly, zero spam.</p>
            {subscribed ? (
              <div className="footer__subscribed">✅ You're subscribed! Check your inbox.</div>
            ) : (
              <form className="footer__newsletter-form" onSubmit={e => { e.preventDefault(); setSubscribed(true) }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="footer__newsletter-input"
                />
                <button type="submit" className="footer__newsletter-btn">
                  <Send size={16} />
                </button>
              </form>
            )}
            <div className="footer__trust-logos">
              <div className="footer__trust-logo">FDA<br /><span>Certified</span></div>
              <div className="footer__trust-logo">NABH<br /><span>Accredited</span></div>
              <div className="footer__trust-logo">ISO<br /><span>9001:2015</span></div>
              <div className="footer__trust-logo">★4.9<br /><span>Google</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__disclaimer">
            ⚕️ Results may vary. All procedures performed by certified dermatologists. This website is for informational purposes only and does not constitute medical advice.
          </p>
          <div className="footer__legal">
            <span>© 2025 Dherma Luxe Aesthetics. All rights reserved.</span>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
