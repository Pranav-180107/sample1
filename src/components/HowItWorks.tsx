import { ChevronRight } from 'lucide-react'
import './HowItWorks.css'

interface HowItWorksProps { lang: 'en' | 'ta' }

const steps = [
  {
    number: '01',
    icon: '📋',
    title: 'Skin & Hair Quiz',
    titleTa: 'சரும மற்றும் முடி வினாடி வினா',
    desc: 'Take our 2-minute online assessment to identify your primary skin/hair concerns.',
    descTa: 'உங்கள் சரும மற்றும் முடி கவலைகளை அடையாளம் காண 2 நிமிட மதிப்பீடு.',
  },
  {
    number: '02',
    icon: '👩‍⚕️',
    title: 'Expert Consultation',
    titleTa: 'நிபுணர் ஆலோசனை',
    desc: 'Meet our board-certified dermatologist in-clinic or via secure video call.',
    descTa: 'எங்கள் சரும மருத்துவரை நேரில் அல்லது வீடியோ அழைப்பில் சந்திக்கவும்.',
  },
  {
    number: '03',
    icon: '🧬',
    title: 'Custom Treatment Plan',
    titleTa: 'தனிப்பயன் சிகிச்சை திட்டம்',
    desc: 'Receive your personalized FDA-approved protocol. No generic plans — ever.',
    descTa: 'FDA அங்கீகரிக்கப்பட்ட தனிப்பயனாக்கப்பட்ட நெறிமுறை பெறுங்கள்.',
  },
  {
    number: '04',
    icon: '📈',
    title: 'Track Your Transformation',
    titleTa: 'உங்கள் மாற்றத்தை கண்காணிக்கவும்',
    desc: 'Progress photos, follow-up check-ins, and an app to monitor your glow journey.',
    descTa: 'முன்னேற்ற புகைப்படங்கள், தொடர் மதிப்பீடுகள் மற்றும் ஆப்.',
  },
]

export default function HowItWorks({ lang }: HowItWorksProps) {
  return (
    <section className="hiw section-pad" id="about">
      <div className="container">
        <div className="hiw__header fade-up">
          <span className="section-label">The Dherma Experience</span>
          <h2>{lang === 'en' ? 'Your Journey to Glowing Skin' : 'பளபளப்பான சருமத்திற்கான உங்கள் பயணம்'}</h2>
          <p>{lang === 'en' ? 'From first quiz to lasting transformation — here\'s how we guide you.' : 'முதல் வினாடி வினாவிலிருந்து நிரந்தர மாற்றம் வரை.'}</p>
        </div>

        <div className="hiw__timeline">
          {steps.map((step, i) => (
            <div key={i} className="hiw__step fade-up" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="hiw__step-content">
                <div className="hiw__step-num">{step.number}</div>
                <div className="hiw__step-icon">{step.icon}</div>
                <h4 className="hiw__step-title">{lang === 'en' ? step.title : step.titleTa}</h4>
                <p className="hiw__step-desc">{lang === 'en' ? step.desc : step.descTa}</p>
              </div>
              {i < steps.length - 1 && <div className="hiw__connector" />}
            </div>
          ))}
        </div>

        <div className="hiw__cta fade-up">
          <a href="#skin-analyzer" className="btn-primary">
            <span>{lang === 'en' ? 'Start with a Free Skin Quiz' : 'இலவச சரும வினாடி வினா'}</span>
            <ChevronRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
