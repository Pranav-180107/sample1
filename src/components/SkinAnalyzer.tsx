import { useState } from 'react'
import { Upload, Camera, ChevronRight, Download, Mail, Loader } from 'lucide-react'
import './SkinAnalyzer.css'

interface SkinAnalyzerProps { lang: 'en' | 'ta' }

const metrics = [
  { label: 'Pigmentation Index', value: 72, color: '#C9967A', unit: '/100' },
  { label: 'Hydration Score', value: 58, color: '#0A3D2B', unit: '/100' },
  { label: 'Texture Grade', value: 81, color: '#7B6B5A', unit: '/100' },
  { label: 'Pore Visibility', value: 45, color: '#E8D5B8', unit: '/100', textColor: '#8a6448' },
  { label: 'Melanin Level', value: 68, color: '#A07848', unit: '/100' },
]

const recommendations = [
  'Q-Switch Laser for Pigmentation',
  'HydraFacial Hydration Protocol',
  'Chemical Peel (TCA) for Texture',
  'Pore Minimizing Treatment',
]

export default function SkinAnalyzer({ lang }: SkinAnalyzerProps) {
  const [phase, setPhase] = useState<'idle' | 'upload' | 'email' | 'loading' | 'result'>('idle')
  const [email, setEmail] = useState('')
  const [dragOver, setDragOver] = useState(false)

  const handleUpload = () => setPhase('upload')
  const handleAnalyze = () => setPhase('email')
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setPhase('loading')
    setTimeout(() => setPhase('result'), 2200)
  }
  const handleReset = () => { setPhase('idle'); setEmail('') }

  return (
    <section className="analyzer section-pad" id="skin-analyzer">
      <div className="container">
        <div className="analyzer__header fade-up">
          <span className="section-label">AI-Powered</span>
          <h2>Know Your Skin.<br /><em>Own Your Glow.</em></h2>
          <p className="analyzer__sub">
            {lang === 'en'
              ? 'Upload a selfie and our AI analyzes your skin in seconds — personalized for Indian skin tones.'
              : 'ஒரு செல்ஃபி பதிவேற்றுங்கள், எங்கள் AI உங்கள் சருமத்தை விரைவாக பகுப்பாய்வு செய்யும்.'}
          </p>
        </div>

        <div className="analyzer__panels">
          {/* Left: Upload / Camera */}
          <div className="analyzer__left fade-up">
            {(phase === 'idle' || phase === 'upload') && (
              <>
                <div
                  className={`analyzer__dropzone ${dragOver ? 'analyzer__dropzone--over' : ''} ${phase === 'upload' ? 'analyzer__dropzone--filled' : ''}`}
                  onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={e => { e.preventDefault(); setDragOver(false); setPhase('upload') }}
                  onClick={phase === 'idle' ? handleUpload : undefined}
                >
                  {phase === 'idle' ? (
                    <>
                      <div className="analyzer__upload-icon"><Upload size={36} /></div>
                      <p className="analyzer__upload-text">Drop your selfie here or click to upload</p>
                      <span className="label-caps">Supports JPG, PNG · Max 10MB</span>
                    </>
                  ) : (
                    <>
                      <div className="analyzer__skin-preview">
                        <div className="analyzer__skin-face">
                          <div className="analyzer__scan-line" />
                        </div>
                        <p className="analyzer__upload-text" style={{ marginTop: 16, color: 'var(--color-primary)' }}>Photo ready for analysis</p>
                      </div>
                    </>
                  )}
                </div>
                <div className="analyzer__actions">
                  <button className="btn-outline" onClick={() => setPhase('upload')}>
                    <Camera size={16} /> <span>Use Camera</span>
                  </button>
                  {phase === 'upload' && (
                    <button className="btn-primary" onClick={handleAnalyze}>
                      <span>Analyze My Skin</span> <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              </>
            )}

            {phase === 'email' && (
              <div className="analyzer__email-gate">
                <div className="analyzer__email-icon"><Mail size={48} /></div>
                <h3>Get Your Full Report</h3>
                <p>Enter your email to receive your personalized skin analysis report, reviewed by our dermatologists.</p>
                <form className="analyzer__email-form" onSubmit={handleEmailSubmit}>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="analyzer__email-input"
                  />
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    <span>Send My Skin Report</span>
                  </button>
                </form>
                <span className="analyzer__disclaimer">
                  🔒 Your data is private. No spam, ever.
                </span>
              </div>
            )}

            {phase === 'loading' && (
              <div className="analyzer__loading">
                <div className="analyzer__loader-ring">
                  <div className="analyzer__loader-inner">
                    <Loader size={36} className="analyzer__spin" />
                  </div>
                </div>
                <h3>Analyzing Your Skin...</h3>
                <p>Our AI is mapping 47 skin parameters. This takes about 2 seconds.</p>
                <div className="analyzer__progress-steps">
                  {['Detecting skin tone', 'Mapping pigmentation', 'Assessing texture', 'Building roadmap'].map((s, i) => (
                    <div key={i} className="analyzer__step">
                      <div className="analyzer__step-dot" style={{ animationDelay: `${i * 0.5}s` }} />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {phase === 'result' && (
              <div className="analyzer__result-actions">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28 }}>Your Skin Report is Ready!</h3>
                <p>Report sent to <strong>{email}</strong>. Our dermatologist will review and follow up within 24h.</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button className="btn-primary">
                    <Download size={16} /> <span>Download PDF Report</span>
                  </button>
                  <button className="btn-outline" onClick={handleReset}>
                    <span>Analyze Again</span>
                  </button>
                </div>
                <a href="#contact" className="btn-ghost" style={{ marginTop: 8 }}>
                  <span>Book Consultation Based on My Report</span> <ChevronRight size={14} />
                </a>
              </div>
            )}
          </div>

          {/* Right: Results Dashboard */}
          <div className="analyzer__right fade-in" style={{ transitionDelay: '0.2s' }}>
            <div className={`analyzer__dashboard ${phase === 'result' ? 'analyzer__dashboard--active' : ''}`}>
              <div className="analyzer__dash-header">
                <span className="label-caps" style={{ color: 'var(--color-accent)' }}>AI Analysis Report</span>
                <span className="analyzer__skin-type">Type III · Indian Skin</span>
              </div>

              {metrics.map((m, i) => (
                <div key={i} className="analyzer__metric">
                  <div className="analyzer__metric-label">
                    <span>{m.label}</span>
                    <span className="analyzer__metric-val">{phase === 'result' ? m.value : '--'}{phase === 'result' ? m.unit : ''}</span>
                  </div>
                  <div className="analyzer__metric-bar">
                    <div
                      className="analyzer__metric-fill"
                      style={{
                        width: phase === 'result' ? `${m.value}%` : '0%',
                        background: m.color,
                        transitionDelay: `${i * 0.12}s`
                      }}
                    />
                  </div>
                </div>
              ))}

              <div className="analyzer__recs">
                <span className="label-caps" style={{ color: 'var(--color-primary)', marginBottom: 12, display: 'block' }}>Recommended Treatments</span>
                {recommendations.map((r, i) => (
                  <div key={i} className="analyzer__rec-item" style={{ opacity: phase === 'result' ? 1 : 0.2 }}>
                    <span className="analyzer__rec-dot" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>

              {phase !== 'result' && (
                <div className="analyzer__dash-overlay">
                  <span>Upload a photo to see your personalized analysis</span>
                </div>
              )}
            </div>

            <p className="analyzer__disclaimer-main">
              ✨ Powered by AI analysis — results reviewed by our board-certified dermatologists. Not a medical diagnosis.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
