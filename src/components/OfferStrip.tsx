import { X } from 'lucide-react'
import './OfferStrip.css'

interface OfferStripProps { lang: 'en' | 'ta' }

import { useState } from 'react'

export default function OfferStrip({ lang }: OfferStripProps) {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className="offer-strip">
      <div className="offer-strip__content">
        <span className="offer-strip__tag">LIMITED OFFER</span>
        <span className="offer-strip__text">
          {lang === 'en'
            ? '🌟 Free Consultation This Week — Limited Slots Available!'
            : '🌟 இந்த வாரம் இலவச ஆலோசனை — குறைந்த இடங்கள் மட்டுமே!'}
        </span>
        <a href="#contact" className="offer-strip__cta">
          {lang === 'en' ? 'Book Now →' : 'இப்போதே பதிவு →'}
        </a>
      </div>
      <button className="offer-strip__close" onClick={() => setVisible(false)} aria-label="Close offer">
        <X size={14} />
      </button>
    </div>
  )
}
