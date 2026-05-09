
import './TrustBar.css'

const items = [
  '25,000+ Patients', '35,000+ Procedures', 'FDA-Approved Technology',
  'NABH Certified', 'ISO 9001:2015', 'Google ★ 4.9',
  'Featured in The Hindu', 'Doctor-Led Always', 'Chennai\'s Top Skin Clinic',
  '7+ Years of Excellence', 'Zero Side-Effects Protocol', 'Free Initial Consultation'
]

export default function TrustBar() {
  return (
    <div className="trust-bar">
      <div className="trust-bar__track">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="trust-bar__item">
            <span className="trust-bar__dot" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
