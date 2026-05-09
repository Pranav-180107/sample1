import { MessageCircle, Bot, X, ChevronRight, Phone } from 'lucide-react'
import { useState } from 'react'
import './FloatingActions.css'

const quickOptions = [
  { icon: '📅', label: 'Book Appointment', href: '#contact' },
  { icon: '💆', label: 'View Services', href: '#treatments' },
  { icon: '💰', label: 'Pricing & Membership', href: '#membership' },
  { icon: '📍', label: 'Get Directions', href: '#contact' },
]

export default function FloatingActions() {
  const [chatOpen, setChatOpen] = useState(false)
  const waLink = 'https://wa.me/919876543210?text=Hello%20Dherma%20Luxe!%20I%20would%20like%20to%20book%20a%20consultation.'

  return (
    <>
      {/* WhatsApp Button */}
      <a href={waLink} target="_blank" rel="noopener" className="floating-wa" aria-label="Chat on WhatsApp">
        <MessageCircle size={26} fill="white" />
        <span className="floating-wa__pulse" />
      </a>

      {/* Chatbot */}
      <div className={`floating-chat ${chatOpen ? 'floating-chat--open' : ''}`}>
        {chatOpen && (
          <div className="floating-chat__panel">
            <div className="floating-chat__header">
              <div className="floating-chat__avatar">💬</div>
              <div>
                <div className="floating-chat__name">Dherma Assistant</div>
                <div className="floating-chat__status">● Online Now</div>
              </div>
              <button className="floating-chat__close" onClick={() => setChatOpen(false)}><X size={18} /></button>
            </div>
            <div className="floating-chat__body">
              <div className="floating-chat__msg">
                Hi! Welcome to Dherma Luxe Aesthetics 👋<br />
                How can I help you today?
              </div>
              <div className="floating-chat__options">
                {quickOptions.map(o => (
                  <a key={o.label} href={o.href} className="floating-chat__option" onClick={() => setChatOpen(false)}>
                    <span>{o.icon}</span>
                    <span>{o.label}</span>
                    <ChevronRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
        <button className="floating-chat__btn" onClick={() => setChatOpen(p => !p)} aria-label="Open chat assistant">
          {chatOpen ? <X size={22} /> : <Bot size={22} />}
        </button>
      </div>

      {/* Mobile Sticky Book Now Bar */}
      <div className="mobile-sticky-bar">
        <a href="tel:+919876543210" className="mobile-sticky-bar__call">
          <Phone size={16} />
          <span>Call</span>
        </a>
        <a href="#contact" className="mobile-sticky-bar__book">
          Book Consultation →
        </a>
        <a href={waLink} target="_blank" rel="noopener" className="mobile-sticky-bar__wa">
          <MessageCircle size={16} />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  )
}
