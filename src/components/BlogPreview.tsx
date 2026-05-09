import { ChevronRight } from 'lucide-react'
import './BlogPreview.css'

const posts = [
  {
    category: 'Tamil Nadu Skin Tips',
    title: 'Why Indian Skin Needs a Different Approach to Pigmentation',
    excerpt: 'Fitzpatrick Type III–V skin responds differently to standard treatments. Here\'s what Chennai\'s top dermatologists recommend.',
    readTime: '6 min read',
    emoji: '🌿',
    color: '#0A3D2B',
  },
  {
    category: 'Monsoon Hair Care',
    title: 'Chennai Monsoon Hair Fall: Complete Prevention Guide 2025',
    excerpt: 'The humid Chennai monsoon triggers a unique pattern of hair thinning. Our trichologist explains what to do — and avoid.',
    readTime: '8 min read',
    emoji: '💧',
    color: '#5a78b8',
  },
  {
    category: 'Pigmentation Guide',
    title: 'Melasma vs. Hyperpigmentation: What\'s the Difference?',
    excerpt: 'Many Chennai patients confuse the two. The right diagnosis changes the entire treatment plan. Learn the key signs.',
    readTime: '5 min read',
    emoji: '🔬',
    color: '#C9967A',
  },
  {
    category: 'Hair Transplant FAQ',
    title: 'FUE vs. Bio-FUE Hair Transplant: Which is Right for You?',
    excerpt: 'Our FUE specialist breaks down the differences, recovery timelines, costs, and which method suits Indian hair texture.',
    readTime: '10 min read',
    emoji: '💫',
    color: '#B35A78',
  },
  {
    category: 'Treatment Explainer',
    title: 'What Actually Happens During a HydraFacial Treatment',
    excerpt: 'Step-by-step breakdown of Dherma Luxe\'s signature HydraFacial protocol — what to expect, results timeline, and aftercare.',
    readTime: '7 min read',
    emoji: '✨',
    color: '#7a6048',
  },
  {
    category: 'Chennai Pollution & Skin',
    title: 'How Chennai\'s Air Pollution Ages Your Skin Faster',
    excerpt: 'PM2.5 particles from Chennai traffic penetrate the skin barrier. Our dermatologist\'s antidote protocol explained.',
    readTime: '6 min read',
    emoji: '🏙️',
    color: '#4a6858',
  },
]

export default function BlogPreview() {
  return (
    <section className="blog section-pad" id="blog">
      <div className="container">
        <div className="blog__header fade-up">
          <span className="section-label">Knowledge Hub</span>
          <h2>Expert Guides for<br /><em>Chennai Skin & Hair</em></h2>
          <p>Free, doctor-written guides for Indian skin conditions, local climate, and treatment education.</p>
        </div>

        <div className="blog__grid">
          {posts.map((post, i) => (
            <article
              key={i}
              className="blog-card fade-up"
              style={{ transitionDelay: `${i * 0.08}s`, '--card-accent': post.color } as React.CSSProperties}
            >
              <div className="blog-card__img" style={{ background: `linear-gradient(135deg, ${post.color}18, ${post.color}30)` }}>
                <span className="blog-card__emoji">{post.emoji}</span>
                <span className="blog-card__cat" style={{ color: post.color }}>{post.category}</span>
              </div>
              <div className="blog-card__body">
                <h4 className="blog-card__title">{post.title}</h4>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <div className="blog-card__footer">
                  <span className="blog-card__read">{post.readTime}</span>
                  <button className="btn-ghost blog-card__cta" style={{ color: post.color }}>
                    <span>Read More</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="blog__cta fade-up">
          <a href="#" className="btn-outline">
            <span>Visit Our Knowledge Hub — Free Expert Guides</span>
            <ChevronRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
