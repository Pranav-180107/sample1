import { useState } from 'react'
import './BeforeAfterGallery.css'

interface BeforeAfterGalleryProps { lang: 'en' | 'ta' }

const filters = ['All', 'Pigmentation', 'Hair Loss', 'Acne Scars', 'Skin Brightening', 'Hair Transplant', 'Body Contouring']

const items = [
  { category: 'Pigmentation', treatment: 'Q-Switch Laser', duration: '6 sessions / 3 months', beforeColor: '#7a5028', afterColor: '#c9967a', desc: 'Significant reduction in melasma' },
  { category: 'Hair Loss', treatment: 'PRP + GFC Therapy', duration: '8 sessions / 5 months', beforeColor: '#4a3828', afterColor: '#7a6048', desc: 'Dense hair regrowth achieved' },
  { category: 'Acne Scars', treatment: 'CO2 Fractional Laser', duration: '4 sessions / 4 months', beforeColor: '#8a6040', afterColor: '#c09870', desc: 'Smooth skin texture restored' },
  { category: 'Skin Brightening', treatment: 'HydraFacial Protocol', duration: '6 sessions / 2 months', beforeColor: '#9a7850', afterColor: '#d4b080', desc: 'Brightened, even skin tone' },
  { category: 'Hair Transplant', treatment: 'FUE Hair Transplant', duration: '1 procedure / 8 months', beforeColor: '#3a3028', afterColor: '#6a5840', desc: 'Natural hairline restoration' },
  { category: 'Body Contouring', treatment: 'CoolSculpting', duration: '3 sessions / 2 months', beforeColor: '#b09070', afterColor: '#d4b890', desc: 'Visible fat reduction & toning' },
]

function BeforeAfterCard({ item }: { item: typeof items[0] }) {
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)

  const handleMouseDown = () => setDragging(true)
  const handleMouseUp = () => setDragging(false)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.min(Math.max(((e.clientX - rect.left) / rect.width) * 100, 5), 95)
    setPos(pct)
  }

  return (
    <div className="ba-card">
      <div
        className="ba-card__slider"
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* After */}
        <div className="ba-card__half" style={{ background: `linear-gradient(160deg, ${item.afterColor}cc, ${item.afterColor})` }} />
        {/* Before (clipped) */}
        <div
          className="ba-card__half ba-card__half--before"
          style={{
            clipPath: `inset(0 ${100-pos}% 0 0)`,
            background: `linear-gradient(160deg, ${item.beforeColor}cc, ${item.beforeColor})`
          }}
        />
        <div className="ba-card__handle" style={{ left: `${pos}%` }}>
          <div className="ba-card__handle-btn">⟺</div>
        </div>
        <span className="ba-card__label ba-card__label--before">Before</span>
        <span className="ba-card__label ba-card__label--after">After</span>
      </div>
      <div className="ba-card__info">
        <span className="ba-card__cat">{item.category}</span>
        <div>
          <p className="ba-card__treatment">{item.treatment}</p>
          <p className="ba-card__duration">{item.duration}</p>
          <p className="ba-card__desc">{item.desc}</p>
        </div>
      </div>
    </div>
  )
}

export default function BeforeAfterGallery({ lang }: BeforeAfterGalleryProps) {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? items : items.filter(i => i.category === active)

  return (
    <section className="gallery section-pad" id="gallery">
      <div className="container">
        <div className="gallery__header fade-up">
          <span className="section-label">Real Results</span>
          <h2>{lang === 'en' ? 'Transformations That Speak' : 'பேசும் மாற்றங்கள்'}</h2>
          <p>{lang === 'en' ? 'Real patients, real results — photographed with patient consent at Dherma Luxe.' : 'உண்மையான நோயாளிகள், உண்மையான முடிவுகள்.'}</p>
        </div>

        <div className="gallery__filters fade-up">
          {filters.map(f => (
            <button
              key={f}
              className={`gallery__filter ${active === f ? 'gallery__filter--active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
          {filtered.map((item, i) => (
            <div key={`${active}-${i}`} className="fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
              <BeforeAfterCard item={item} />
            </div>
          ))}
        </div>

        <p className="gallery__consent fade-up">
          📋 All before & after photos shared with informed patient consent. Individual results may vary.
        </p>

        <div className="gallery__cta fade-up">
          <a href="#contact" className="btn-primary">
            <span>See Your Potential — Book a Consultation</span>
          </a>
        </div>
      </div>
    </section>
  )
}
