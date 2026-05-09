import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import './Testimonials.css'

const reviews = [
  {
    name: 'Priya Ramachandran',
    area: 'Adyar, Chennai',
    treatment: 'Pigmentation Treatment',
    rating: 5,
    text: 'I struggled with melasma for 5 years. After just 4 sessions of Q-Switch laser at Dherma Luxe, my skin has never looked better. Dr. Priya was incredibly thorough and explained every step. The follow-up care is exceptional — I feel like a completely new person!',
    emoji: '👩',
  },
  {
    name: 'Arun Krishnaswamy',
    area: 'Velachery, Chennai',
    treatment: 'FUE Hair Transplant',
    rating: 5,
    text: 'After years of hair loss, I finally took the plunge with Dherma Luxe. Dr. Karthik\'s expertise in FUE transplant is unmatched in Chennai. 8 months later, I have a natural, dense hairline I\'m proud of. Worth every rupee — my confidence is back!',
    emoji: '👨',
  },
  {
    name: 'Deepika Annamalai',
    area: 'T. Nagar, Chennai',
    treatment: 'HydraFacial + Chemical Peel',
    rating: 5,
    text: 'The combination of HydraFacial and TCA peel transformed my dull, textured skin in just 6 sessions. The clinic is immaculate, the staff is professional, and you can genuinely feel the doctor\'s passion for results. Absolutely recommend to every woman in Chennai!',
    emoji: '👩',
  },
  {
    name: 'Karthikeyan Pillai',
    area: 'Anna Nagar, Chennai',
    treatment: 'PRP Hair Therapy',
    rating: 5,
    text: 'Skeptical at first about PRP, but the team at Dherma Luxe convinced me with science. After 6 sessions, my hairfall reduced by nearly 80% and I can see new growth. The AI skin analysis tool is fascinating — they knew my concerns before I even mentioned them!',
    emoji: '👨',
  },
  {
    name: 'Sruthi Narayanan',
    area: 'Porur, Chennai',
    treatment: 'Botox & Lip Augmentation',
    rating: 5,
    text: 'The most professional aesthetics experience in Tamil Nadu. Dr. Meenakshi\'s technique with Botox is artful — completely natural, no frozen look. My lips look fuller and perfectly proportional. This is truly luxury medicine at its finest in Chennai.',
    emoji: '👩',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isAutoPlaying) {
      timerRef.current = setInterval(() => {
        setCurrent(prev => (prev + 1) % reviews.length)
      }, 5000)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [isAutoPlaying, current])

  const prev = () => { setCurrent(p => (p - 1 + reviews.length) % reviews.length); setIsAutoPlaying(false) }
  const next = () => { setCurrent(p => (p + 1) % reviews.length); setIsAutoPlaying(false) }

  const review = reviews[current]

  return (
    <section className="testimonials section-pad">
      <div className="testimonials__inner">
        <div className="testimonials__bg-text">Glow</div>

        <div className="container">
          <div className="testimonials__header fade-up">
            <span className="section-label" style={{ color: 'var(--color-secondary)' }}>What Patients Say</span>
            <h2 style={{ color: 'var(--color-secondary)' }}>Stories of Transformation</h2>
          </div>

          <div className="testimonials__carousel">
            <button className="testimonials__arrow testimonials__arrow--left" onClick={prev}>
              <ChevronLeft size={24} />
            </button>

            <div className="testimonials__card">
              <div className="testimonials__quote">"</div>
              <p className="testimonials__text">{review.text}</p>
              <div className="testimonials__rating">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <div className="testimonials__patient">
                <div className="testimonials__avatar">{review.emoji}</div>
                <div>
                  <p className="testimonials__name">{review.name}</p>
                  <p className="testimonials__meta">{review.area} · {review.treatment}</p>
                </div>
              </div>
            </div>

            <button className="testimonials__arrow testimonials__arrow--right" onClick={next}>
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="testimonials__dots">
            {reviews.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot ${i === current ? 'testimonials__dot--active' : ''}`}
                onClick={() => { setCurrent(i); setIsAutoPlaying(false) }}
              />
            ))}
          </div>

          <div className="testimonials__google fade-up">
            <div className="testimonials__g-badge">
              <span style={{ fontSize: 22 }}>🟡</span>
              <div>
                <div className="testimonials__g-title">Google Reviews</div>
                <div className="testimonials__g-score">★★★★★ <strong>4.9</strong> / 5 · <span>2,847 reviews</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
