import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Bridal.css'

const WA = 'https://wa.me/918432800855?text=Hi%2C%20I%20would%20like%20to%20book%20a%20bridal%20service.'

const bridalServices = [
  { icon: '💍', title: 'Luxury Bridal Makeup', desc: 'Full HD & Airbrush bridal makeup for your dream wedding look.' },
  { icon: '🌟', title: 'Pre-Bridal Glow', desc: 'Complete pre-bridal facials, polishing and skin prep package.' },
  { icon: '👰', title: 'Engagement Makeup', desc: 'Perfectly balanced radiant look for your ring ceremony.' },
  { icon: '💎', title: 'Reception Makeup', desc: 'Glamorous and sophisticated looks for your reception night.' },
  { icon: '🎉', title: 'Party/Event Makeup', desc: 'Stunning looks for bridesmaids, family and special events.' },
  { icon: '👁', title: 'Eye Makeup', desc: 'Custom eye looks — from classic smokey to dewy shimmer.' },
  { icon: '✨', title: 'Clean Makeup', desc: 'Minimalist, fresh & elegant makeup for subtle beauty.' },
  { icon: '💇', title: 'Bridal Hairstyling', desc: 'Artistic updos, braids and curls to complement your bridal look.' },
]

const processTimeline = [
  { step: 'Consultation', desc: 'Discussion about your skin type, wedding outfit, and desired look.' },
  { step: 'Skin Prep', desc: 'Professional skin hydration and priming for a long-lasting finish.' },
  { step: 'Makeup Trial', desc: 'Optional trial to finalize the colors and techniques before the big day.' },
  { step: 'Final Look', desc: 'Expert application of makeup and hair styling for the wedding.' },
  { step: 'Touch-up Guidance', desc: 'Tips and kit for keeping your look fresh throughout the ceremony.' }
]

const slides = [
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
]

export default function Bridal() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), [])
  const prev = () => setCurrent(c => (c - 1 + slides.length) % slides.length)

  useEffect(() => {
    const t = setInterval(next, 4500)
    return () => clearInterval(t)
  }, [next])

  return (
    <section id="bridal" className="bridal-section">
      <div className="bridal-bg-decor" />
      <div className="container bridal-container">
        {/* Text Side */}
        <motion.div
          className="bridal-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
        >
          <div className="section-label">Bridal Specialists</div>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>
            Your Dream <span style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Bridal Look</span><br />
            Starts Here
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.75, marginBottom: '36px', fontSize: '0.97rem' }}>
            At The Looklive Salon, your wedding day transformation is our most treasured art.
            Our expert bridal artists create timeless, personalized looks using premium international products
            that stay flawless from the mandap to the reception.
          </p>
          <div className="bridal-services-grid">
            {bridalServices.map((s, i) => (
              <motion.div
                key={i}
                className="bridal-service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.5 }}
              >
                <span className="bridal-icon">{s.icon}</span>
                <div>
                  <div className="bridal-s-title">{s.title}</div>
                  <div className="bridal-s-desc">{s.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary bridal-cta">
            💍 Book Bridal Consultation
          </a>
        </motion.div>

        {/* Slider Side */}
        <motion.div
          className="bridal-slider"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.2 }}
        >
          <div className="bridal-slider-inner">
            <AnimatePresence mode="wait">
              <motion.img
                key={current}
                src={slides[current]}
                alt="Bridal look"
                className="bridal-slide-img"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.9 }}
              />
            </AnimatePresence>
            <div className="bridal-slider-overlay" />
            <button className="bridal-arrow prev" onClick={prev} aria-label="Previous">‹</button>
            <button className="bridal-arrow next" onClick={next} aria-label="Next">›</button>
            <div className="bridal-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`bridal-dot${i === current ? ' active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
          <div className="bridal-badge">
            <span>💍</span>
            <span className="bridal-badge-text">Bridal Specialist</span>
          </div>
        </motion.div>
      </div>
      <div className="bridal-timeline-section">
        <div className="container">
          <div className="section-label" style={{ textAlign: 'center' }}>The Journey</div>
          <h2 className="section-title" style={{ textAlign: 'center', color: 'var(--white)', marginBottom: '50px' }}>Our <span>Bridal Process</span></h2>
          <div className="bridal-timeline">
            {processTimeline.map((item, i) => (
              <motion.div 
                key={i}
                className="timeline-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="timeline-num">{i + 1}</div>
                <h3 className="timeline-step">{item.step}</h3>
                <p className="timeline-desc">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="bridal-package-banner">
        <div className="container banner-inner">
          <div className="banner-text">
            <h3>Exclusive Bridal Packages</h3>
            <p>Get special discounts on booking pre-bridal and bridal services together!</p>
          </div>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary banner-btn">
            💍 Get Package Details
          </a>
        </div>
      </div>
    </section>
  )
}
