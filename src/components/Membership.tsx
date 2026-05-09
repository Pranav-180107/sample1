import { Check, Star, ChevronRight } from 'lucide-react'
import './Membership.css'

const tiers = [
  {
    id: 'silver',
    icon: '🥈',
    name: 'Silver Glow',
    period: 'Monthly',
    price: '₹3,999',
    priceNote: '/month',
    badge: null,
    features: [
      '1 HydraFacial per month',
      'Monthly Skin Review',
      'Home Care Kit included',
      'Priority appointment scheduling',
      'Email skin consultations',
    ],
    savings: 'Save up to 20%',
    color: '#9BA3AF',
    gradient: 'linear-gradient(135deg, #f0f0f0, #e0e0e0)',
    cta: 'Join Silver Glow',
  },
  {
    id: 'gold',
    icon: '👑',
    name: 'Gold Glow',
    period: 'Quarterly',
    price: '₹18,999',
    priceNote: '/quarter',
    badge: 'Most Popular',
    features: [
      'PRP Session quarterly',
      'Laser Session quarterly',
      'Priority booking always',
      'Virtual follow-up consultations',
      'Personalized home care protocol',
      'AI skin progress tracking',
    ],
    savings: 'Save up to 30%',
    color: '#E8D5B8',
    gradient: 'linear-gradient(135deg, var(--color-primary), #145238)',
    cta: 'Join Gold Glow',
    featured: true,
  },
  {
    id: 'platinum',
    icon: '💎',
    name: 'Platinum Glow',
    period: 'Annual',
    price: '₹89,999',
    priceNote: '/year',
    badge: 'All Inclusive',
    features: [
      'Unlimited access to all treatments',
      'Nutrition & wellness consultation',
      'Dherma Luxe Community Access',
      'VIP Skin Events & Launches',
      'Dedicated doctor liaison',
      'Annual full skin & hair audit',
      'Home delivery of all care products',
    ],
    savings: 'Save up to 35%',
    color: '#C9967A',
    gradient: 'linear-gradient(135deg, #2d1a0e, #5a3820)',
    cta: 'Join Platinum Glow',
  },
]

export default function Membership() {
  return (
    <section className="membership section-pad" id="membership">
      <div className="container">
        <div className="membership__header fade-up">
          <span className="section-label">Glow Club</span>
          <h2>Invest in Your Skin.<br /><em>Save Significantly.</em></h2>
          <p>Members save up to 35% vs. individual bookings — plus exclusive perks, priority access, and home care delivery.</p>
        </div>

        <div className="membership__grid">
          {tiers.map((tier, i) => (
            <div
              key={tier.id}
              className={`membership-card fade-up ${tier.featured ? 'membership-card--featured' : ''}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {tier.badge && (
                <div className="membership-card__badge" style={{ background: tier.featured ? 'var(--color-secondary)' : 'var(--color-accent)' }}>
                  {tier.badge}
                </div>
              )}

              <div className="membership-card__top" style={{ background: tier.featured ? tier.gradient : undefined }}>
                <span className="membership-card__icon">{tier.icon}</span>
                <div>
                  <p className="membership-card__period label-caps">{tier.period}</p>
                  <h3 className="membership-card__name" style={{ color: tier.featured ? 'var(--color-secondary)' : 'var(--color-text)' }}>{tier.name}</h3>
                </div>
                <div className="membership-card__price-wrap">
                  <span className="membership-card__price" style={{ color: tier.featured ? 'white' : 'var(--color-primary)' }}>{tier.price}</span>
                  <span className="membership-card__period-text" style={{ color: tier.featured ? 'rgba(255,255,255,0.6)' : 'var(--color-text-light)' }}>{tier.priceNote}</span>
                </div>
              </div>

              <div className="membership-card__body">
                <ul className="membership-card__features">
                  {tier.features.map(f => (
                    <li key={f} className="membership-card__feature">
                      <div className="membership-card__check" style={{ background: tier.featured ? 'rgba(10,61,43,0.1)' : 'rgba(10,61,43,0.06)' }}>
                        <Check size={12} strokeWidth={3} style={{ color: 'var(--color-primary)' }} />
                      </div>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="membership-card__savings">
                  <Star size={14} fill="currentColor" style={{ color: '#F59E0B' }} />
                  <span>{tier.savings} vs. individual bookings</span>
                </div>

                <button className={`membership-card__cta ${tier.featured ? 'btn-primary' : 'btn-outline'}`}>
                  <span>{tier.cta}</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="membership__note fade-up">
          💳 All memberships include: Priority Booking · Exclusive Offers · Home Care Delivery · Virtual Check-ins
        </p>
      </div>
    </section>
  )
}
