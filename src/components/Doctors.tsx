import { ChevronRight, Video } from 'lucide-react'
import './Doctors.css'

interface DoctorsProps { lang: 'en' | 'ta' }

const doctors = [
  {
    name: 'Dr. Priya Rajendran',
    designation: 'Chief Dermatologist & Founder',
    qualification: 'MBBS, MD Dermatology (JIPMER)',
    fellowship: 'Fellowship in Aesthetic Medicine, Paris',
    experience: '12 Years',
    specializations: ['Pigmentation', 'Anti-Ageing', 'Laser Therapy'],
    languages: ['English', 'Tamil', 'Hindi'],
    emoji: '👩‍⚕️',
    color: '#C9967A',
  },
  {
    name: 'Dr. Karthik Suresh',
    designation: 'Senior Trichologist',
    qualification: 'MBBS, MD Dermatology (Madras Medical College)',
    fellowship: 'Advanced Hair Transplant Certification, Korea',
    experience: '9 Years',
    specializations: ['Hair Transplant (FUE)', 'PRP Therapy', 'Scalp Analysis'],
    languages: ['Tamil', 'English'],
    emoji: '👨‍⚕️',
    color: '#0A3D2B',
  },
  {
    name: 'Dr. Meenakshi Anand',
    designation: 'Aesthetic Medicine Specialist',
    qualification: 'MBBS, Diploma in Cosmetology',
    fellowship: 'Certified Botox & Filler Practitioner',
    experience: '7 Years',
    specializations: ['Botox', 'Fillers', 'Lip Augmentation'],
    languages: ['Tamil', 'English', 'Telugu'],
    emoji: '👩‍⚕️',
    color: '#B35A78',
  },
]

export default function Doctors({ lang }: DoctorsProps) {
  return (
    <section className="doctors section-pad" id="doctors">
      <div className="container">
        <div className="doctors__header fade-up">
          <span className="section-label">Expert Care</span>
          <h2>{lang === 'en' ? 'Meet the Doctors Behind Your Glow' : 'உங்கள் பளபளப்பின் பின்னால் உள்ள மருத்துவர்களை சந்திக்கவும்'}</h2>
          <p>{lang === 'en'
            ? 'Every treatment is performed or directly supervised by our board-certified dermatologists — never by technicians alone.'
            : 'அனைத்து சிகிச்சைகளும் நிபுணத்துவ மருத்துவர்களால் நேரடியாக கண்காணிக்கப்படுகின்றன.'
          }</p>
        </div>

        <div className="doctors__grid">
          {doctors.map((doc, i) => (
            <div key={i} className="doctor-card fade-up" style={{ transitionDelay: `${i * 0.12}s`, '--doc-color': doc.color } as React.CSSProperties}>
              <div className="doctor-card__photo">
                <div className="doctor-card__photo-bg" style={{ background: `linear-gradient(160deg, ${doc.color}22, ${doc.color}44)` }}>
                  <span className="doctor-card__emoji">{doc.emoji}</span>
                </div>
                <div className="doctor-card__exp">
                  <span>{doc.experience}</span>
                  <span style={{ fontSize: 10, opacity: 0.7 }}>Experience</span>
                </div>
              </div>

              <div className="doctor-card__body">
                <div>
                  <h4 className="doctor-card__name">{doc.name}</h4>
                  <p className="doctor-card__designation" style={{ color: doc.color }}>{doc.designation}</p>
                  <p className="doctor-card__qual">{doc.qualification}</p>
                  <p className="doctor-card__qual" style={{ fontSize: 12 }}>{doc.fellowship}</p>
                </div>

                <div className="doctor-card__specs">
                  {doc.specializations.map(s => (
                    <span key={s} className="doctor-card__spec-tag">{s}</span>
                  ))}
                </div>

                <div className="doctor-card__langs">
                  <span className="label-caps" style={{ color: 'var(--color-text-light)', fontSize: 10 }}>Languages: </span>
                  <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{doc.languages.join(' · ')}</span>
                </div>

                <div className="doctor-card__actions">
                  <a href="#contact" className="btn-primary doctor-card__btn">
                    <span>Book with {doc.name.split(' ')[0]} {doc.name.split(' ')[1]}</span>
                    <ChevronRight size={14} />
                  </a>
                  <button className="doctor-card__video-btn">
                    <Video size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="doctors__trust fade-up">
          <div className="doctors__trust-icon">🏥</div>
          <p>"All treatments performed or directly supervised by board-certified dermatologists — never by technicians alone."</p>
        </div>
      </div>
    </section>
  )
}
