import { useState } from 'react'
import { Phone, MessageCircle, Mail, MapPin, Clock, Send } from 'lucide-react'
import './LocationBooking.css'

interface LocationBookingProps { lang: 'en' | 'ta' }

const hours = [
  { day: 'Monday – Friday', time: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 2:00 PM' },
]

export default function LocationBooking({ lang }: LocationBookingProps) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', concern: '', date: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="location section-pad" id="contact">
      <div className="container">
        <div className="location__header fade-up">
          <span className="section-label">Visit Us</span>
          <h2>{lang === 'en' ? 'Find Us in Chennai' : 'சென்னையில் எங்களை கண்டறியுங்கள்'}</h2>
          <p>{lang === 'en' ? 'Two prime locations in Chennai, designed for your convenience. Book online or walk in.' : 'சென்னையில் இரண்டு கிளைகள். ஆன்லைனில் பதிவு செய்யுங்கள் அல்லது நேரில் வாருங்கள்.'}</p>
        </div>

        <div className="location__grid">
          {/* Left: Info + Map */}
          <div className="location__info fade-up">
            <div className="location__clinic-card">
              <div className="location__clinic-badge">Main Clinic</div>
              <h4 className="location__clinic-name">Dherma Luxe Aesthetics — Nungambakkam</h4>
              <div className="location__detail">
                <MapPin size={16} />
                <span>42, Khader Nawaz Khan Road, Nungambakkam, Chennai – 600006</span>
              </div>
              <div className="location__detail">
                <Phone size={16} />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </div>
              <div className="location__detail">
                <Mail size={16} />
                <a href="mailto:hello@dhermaluxe.com">hello@dhermaluxe.com</a>
              </div>
              <div className="location__hours">
                <div className="location__hours-header">
                  <Clock size={16} />
                  <span className="label-caps">Operating Hours</span>
                </div>
                {hours.map(h => (
                  <div key={h.day} className="location__hour-row">
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="location__contact-btns">
                <a href="tel:+919876543210" className="location__contact-btn location__contact-btn--call">
                  <Phone size={16} /> <span>Call Now</span>
                </a>
                <a href="https://wa.me/919876543210?text=Hello%20Dherma%20Luxe!%20I%20would%20like%20to%20book%20a%20consultation." target="_blank" rel="noopener" className="location__contact-btn location__contact-btn--whatsapp">
                  <MessageCircle size={16} /> <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Map Embed */}
            <div className="location__map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5!2d80.2437!3d13.0601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAzJzM2LjQiTiA4MMKwMTQnMzguMSJF!5e0!3m2!1sen!2sin!4v1620000000000"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: '16px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dherma Luxe Location"
              />
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="location__form-wrap fade-up" style={{ transitionDelay: '0.15s' }}>
            <div className="location__form-card">
              <div className="location__form-header">
                <h3>{lang === 'en' ? 'Book Your Consultation' : 'ஆலோசனை பதிவு செய்யுங்கள்'}</h3>
                <p>{lang === 'en' ? 'Fill this form or call us — we\'ll confirm within 1 hour.' : 'படிவத்தை நிரப்புங்கள் — 1 மணி நேரத்தில் உறுதிப்படுத்துவோம்.'}</p>
              </div>

              {submitted ? (
                <div className="location__success">
                  <div className="location__success-icon">🎉</div>
                  <h4>Consultation Request Received!</h4>
                  <p>Our team will contact you within 1 hour to confirm your appointment. Check your email for details.</p>
                  <button className="btn-outline" onClick={() => setSubmitted(false)}>Book Another</button>
                </div>
              ) : (
                <form className="location__form" onSubmit={handleSubmit}>
                  <div className="location__form-row">
                    <div className="location__field">
                      <label>Full Name</label>
                      <input type="text" placeholder="Priya Kumar" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                    </div>
                    <div className="location__field">
                      <label>Phone Number</label>
                      <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
                    </div>
                  </div>
                  <div className="location__field">
                    <label>Email Address</label>
                    <input type="email" placeholder="priya@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                  </div>
                  <div className="location__field">
                    <label>Primary Concern</label>
                    <select value={form.concern} onChange={e => setForm({...form, concern: e.target.value})} required>
                      <option value="">Select your concern</option>
                      <option>Pigmentation & Dark Spots</option>
                      <option>Hair Loss & Thinning</option>
                      <option>Acne & Acne Scars</option>
                      <option>Anti-Ageing & Fine Lines</option>
                      <option>Hair Transplant</option>
                      <option>Botox & Fillers</option>
                      <option>Laser Treatments</option>
                      <option>General Skin Consultation</option>
                    </select>
                  </div>
                  <div className="location__field">
                    <label>Preferred Date</label>
                    <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <button type="submit" className="btn-primary location__submit">
                    <Send size={16} />
                    <span>Confirm My Consultation</span>
                  </button>
                  <p className="location__form-note">
                    🔒 Your information is secure. We'll never share your data.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
