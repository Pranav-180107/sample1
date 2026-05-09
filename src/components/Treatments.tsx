import { useState } from 'react'
import { ChevronRight, Sparkles } from 'lucide-react'
import './Treatments.css'

interface TreatmentsProps { lang: 'en' | 'ta' }

const categories = [
  {
    id: 'skin',
    icon: '✨',
    title: 'Skin Rejuvenation',
    titleTa: 'சரும புத்துணர்ச்சி',
    color: '#C9967A',
    gradient: 'linear-gradient(135deg, #f9f0e8 0%, #f0e0cc 100%)',
    services: ['HydraFacial & Chemical Peels', 'HIFU & Microneedling', 'Laser Skin Resurfacing'],
    all: ['Hydra Facial', 'Chemical Peels', 'Vampire Facial', 'Microneedling', 'HIFU', 'Pigmentation Treatments', 'Laser Skin Resurfacing', 'Derma Stamp'],
    desc: 'Restore radiance, reduce pigmentation, and achieve the glow your skin deserves.',
  },
  {
    id: 'hair',
    icon: '💫',
    title: 'Hair Restoration',
    titleTa: 'முடி மீட்டெடுப்பு',
    color: '#0A3D2B',
    gradient: 'linear-gradient(135deg, #e8f0ec 0%, #d0e4d9 100%)',
    services: ['PRP & GFC Therapy', 'FUE Hair Transplant', 'Exosome Treatment'],
    all: ['PRP', 'GFC Therapy', 'Exosome Treatment', 'Hair Transplant (FUE/Bio-FUE)', 'SHI Method', 'Scalp Micropigmentation', 'Mesotherapy'],
    desc: 'Science-backed solutions for hair thinning, loss, and transplant with proven results.',
  },
  {
    id: 'laser',
    icon: '⚡',
    title: 'Laser & Advanced Tech',
    titleTa: 'லேசர் மற்றும் மேம்பட்ட தொழில்நுட்பம்',
    color: '#5a4a8a',
    gradient: 'linear-gradient(135deg, #edeaf5 0%, #ddd5ee 100%)',
    services: ['FDA Laser Hair Removal', 'CO2 Fractional Laser', 'CoolSculpting'],
    all: ['Laser Hair Removal (FDA-approved)', 'Q-Switch Nd:YAG', 'CO2 Fractional Laser', 'CoolSculpting', 'Body Contouring'],
    desc: 'State-of-the-art FDA-certified technology for lasting, transformative results.',
  },
  {
    id: 'aesthetics',
    icon: '🌸',
    title: 'Special Aesthetics',
    titleTa: 'சிறப்பு அழகியல்',
    color: '#B35A78',
    gradient: 'linear-gradient(135deg, #f5e8ee 0%, #ead0dc 100%)',
    services: ['Botox & Fillers', 'Lip Augmentation', 'Anti-Ageing Protocols'],
    all: ['Eyelash Extensions', 'Lip Augmentation', 'Botox', 'Fillers', 'Anti-Ageing Protocols', 'Monsoon Skin Care Packages'],
    desc: 'Sculpt, enhance, and age gracefully with our premium aesthetic medicine services.',
  },
]

export default function Treatments({ lang }: TreatmentsProps) {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <section className="treatments section-pad" id="treatments">
      <div className="container">
        <div className="treatments__header fade-up">
          <span className="section-label">Our Expertise</span>
          <h2>{lang === 'en' ? 'Treatments Tailored for You' : 'உங்களுக்காக வடிவமைக்கப்பட்ட சிகிச்சைகள்'}</h2>
          <p>{lang === 'en' ? 'Every treatment protocol at Dherma Luxe is customized — never a one-size-fits-all approach.' : 'தனிப்பட்ட சிகிச்சை திட்டங்கள் மட்டுமே.'}</p>
        </div>

        <div className="treatments__grid">
          {categories.map((cat, i) => (
            <div
              key={cat.id}
              className={`treatment-card fade-up ${expanded === cat.id ? 'treatment-card--expanded' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s`, '--card-color': cat.color } as React.CSSProperties}
            >
              <div className="treatment-card__bg" style={{ background: cat.gradient }} />
              <div className="treatment-card__inner">
                <div className="treatment-card__top">
                  <div className="treatment-card__icon">{cat.icon}</div>
                  <h3 className="treatment-card__title">{lang === 'en' ? cat.title : cat.titleTa}</h3>
                  <p className="treatment-card__desc">{cat.desc}</p>
                </div>

                <ul className="treatment-card__services">
                  {cat.services.map(s => (
                    <li key={s} className="treatment-card__service">
                      <span className="treatment-card__service-dot" style={{ background: cat.color }} />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>

                {expanded === cat.id && (
                  <div className="treatment-card__all">
                    <span className="label-caps" style={{ color: cat.color, marginBottom: 12, display: 'block' }}>All Treatments</span>
                    <div className="treatment-card__tags">
                      {cat.all.map(t => (
                        <span key={t} className="treatment-card__tag" style={{ borderColor: cat.color }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  className="treatment-card__cta"
                  style={{ color: cat.color }}
                  onClick={() => setExpanded(expanded === cat.id ? null : cat.id)}
                >
                  <span>{expanded === cat.id ? 'Show Less' : 'View All Treatments'}</span>
                  <ChevronRight size={16} style={{ transform: expanded === cat.id ? 'rotate(90deg)' : 'none', transition: '0.3s' }} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="treatments__cta fade-up">
          <a href="#skin-analyzer" className="btn-primary">
            <Sparkles size={16} />
            <span>{lang === 'en' ? 'Find My Perfect Treatment' : 'என் சிகிச்சையை கண்டறிக'}</span>
          </a>
          <a href="#contact" className="btn-outline">
            <span>{lang === 'en' ? 'Book Consultation' : 'ஆலோசனை பதிவு'}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
