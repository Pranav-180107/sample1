import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Star, Award, Shield, Users } from 'lucide-react'
import './Hero.css'

interface HeroProps { lang: 'en' | 'ta' }

export default function Hero({ lang }: HeroProps) {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)

  const headline = lang === 'en'
    ? 'Science-Backed Glow for Real Skin in Chennai'
    : 'சென்னையில் உண்மையான சருமத்திற்கு அறிவியல் பூர்வமான பளபளப்பு'

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleTouchStart = () => setIsDragging(true)

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging || !sliderRef.current) return
      const rect = sliderRef.current.getBoundingClientRect()
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX
      const pct = Math.min(Math.max(((x - rect.left) / rect.width) * 100, 5), 95)
      setSliderPos(pct)
    }
    const handleUp = () => setIsDragging(false)
    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseup', handleUp)
    window.addEventListener('touchmove', handleMove as EventListener)
    window.addEventListener('touchend', handleUp)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseup', handleUp)
      window.removeEventListener('touchmove', handleMove as EventListener)
      window.removeEventListener('touchend', handleUp)
    }
  }, [isDragging])

  return (
    <section className="hero" id="home">
      <div className="hero__inner">
        {/* Left: Content */}
        <div className="hero__content">
          <div className="fade-up">
            <span className="section-label">Chennai's Premier Skin Clinic</span>
          </div>

          <h1 className="hero__headline fade-up" style={{ transitionDelay: '0.1s' }}>
            {headline.split(' ').map((word, i) => (
              <span key={i} className="hero__word" style={{ animationDelay: `${i * 0.06}s` }}>
                {word}{' '}
              </span>
            ))}
          </h1>

          <p className="hero__sub fade-up" style={{ transitionDelay: '0.3s' }}>
            {lang === 'en'
              ? 'Doctor-led, FDA-approved treatments personalized for Tamil Nadu skin — pigmentation, hair loss, ageing, and beyond.'
              : 'மருத்துவர் தலைமையில், FDA அங்கீகரிக்கப்பட்ட சிகிச்சைகள் தமிழ்நாடு சருமத்திற்கு தனிப்பயனாக்கப்பட்டுள்ளன.'}
          </p>

          <div className="hero__ctas fade-up" style={{ transitionDelay: '0.5s' }}>
            <a href="#contact" className="btn-primary">
              <span>{lang === 'en' ? 'Book Your Consultation' : 'ஆலோசனை பதிவு'}</span>
              <ChevronRight size={16} />
            </a>
            <a href="#treatments" className="btn-ghost">
              <span>{lang === 'en' ? 'Explore Treatments' : 'சிகிச்சைகளை காண்க'}</span>
              <ChevronRight size={14} />
            </a>
          </div>

          {/* Trust Strip */}
          <div className="hero__trust fade-up" style={{ transitionDelay: '0.7s' }}>
            <div className="hero__trust-item">
              <Star size={15} fill="currentColor" />
              <span>4.9★ on Google</span>
            </div>
            <div className="hero__trust-divider" />
            <div className="hero__trust-item">
              <Users size={15} />
              <span>2,800+ Patients</span>
            </div>
            <div className="hero__trust-divider" />
            <div className="hero__trust-item">
              <Shield size={15} />
              <span>FDA-Certified</span>
            </div>
            <div className="hero__trust-divider" />
            <div className="hero__trust-item">
              <Award size={15} />
              <span>7+ Years</span>
            </div>
          </div>
        </div>

        {/* Right: Before/After Slider */}
        <div className="hero__media fade-in" style={{ transitionDelay: '0.2s' }}>
          <div className="hero__before-after" ref={sliderRef}>
            {/* After image (full) */}
            <div className="hero__ba-after">
              <div className="hero__ba-img hero__ba-img--after" />
            </div>
            {/* Before image (clipped) */}
            <div className="hero__ba-before" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
              <div className="hero__ba-img hero__ba-img--before" />
            </div>
            {/* Slider handle */}
            <div
              className={`hero__ba-handle ${isDragging ? 'hero__ba-handle--dragging' : ''}`}
              style={{ left: `${sliderPos}%` }}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
            >
              <div className="hero__ba-line" />
              <div className="hero__ba-btn">
                <span>◀</span>
                <span>▶</span>
              </div>
              <div className="hero__ba-line" />
            </div>
            <span className="hero__ba-label hero__ba-label--before">Before</span>
            <span className="hero__ba-label hero__ba-label--after">After</span>
          </div>

          <div className="hero__media-tags">
            <span className="hero__tag">Pigmentation</span>
            <span className="hero__tag">Skin Brightening</span>
            <span className="hero__tag">4 Sessions</span>
          </div>

          {/* Floating card */}
          <div className="hero__floating-card">
            <div className="hero__fc-avatar">✨</div>
            <div>
              <div className="hero__fc-name">Priya R.</div>
              <div className="hero__fc-text">Pigmentation cleared in 3 sessions!</div>
              <div className="hero__fc-stars">★★★★★</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint">
        <div className="hero__scroll-line" />
        <span className="label-caps">Scroll</span>
      </div>
    </section>
  )
}
