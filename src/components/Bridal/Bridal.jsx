import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Bridal.css'

const WA = 'https://wa.me/918432800855?text=Hi%2C%20I%20would%20like%20to%20book%20a%20bridal%20service.'

const bridalServices = [
  { icon: '💍', title: 'Bridal Makeup', desc: 'Full HD bridal makeup for your dream wedding look.' },
  { icon: '🎉', title: 'Party/Event Makeup', desc: 'Glamorous looks for parties, receptions and events.' },
  { icon: '👁', title: 'Eye Makeup', desc: 'Stunning eye looks — smokey, cat-eye, or natural.' },
  { icon: '✨', title: 'Clean Makeup', desc: 'Dewy, fresh & minimalist makeup for elegant occasions.' },
  { icon: '🌟', title: 'Pre-Bridal Glow', desc: 'Complete pre-bridal facials and skin prep package.' },
  { icon: '💇', title: 'Bridal Hairstyling', desc: 'Updos, braids, curls & more for your special day.' },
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
    </section>
  )
}
