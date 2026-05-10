import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Hero.css'

const WA_LINK = 'https://wa.me/918432800855?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment.'

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80',
    label: 'Luxury Salon Interior',
  },
  {
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1920&q=80',
    label: 'Bridal Makeup',
  },
  {
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1920&q=80',
    label: 'Facial Treatment',
  },
  {
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80',
    label: 'Hair Styling',
  },
  {
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1920&q=80',
    label: 'Manicure & Pedicure',
  },
]

const trustCards = [
  { icon: '⭐', value: '4.9', label: 'Google Rating' },
  { icon: '💬', value: '143+', label: 'Happy Clients' },
  { icon: '👩', value: '100%', label: 'Females Only' },
  { icon: '💍', value: 'Bridal', label: 'Services' },
  { icon: '🕗', value: '8 AM', label: 'Opens Sunday' },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % slides.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next, paused])

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <section id="home" className="hero">
        {/* Slider */}
      <div className="hero-slider">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="hero-slide"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.04, opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          >
            <img
              src={slides[current].img}
              alt={slides[current].label}
              className="hero-img"
              loading={current === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </motion.div>
        </AnimatePresence>
        {/* Overlay */}
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className="hero-content container">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="hero-label">✦ Females Only Beauty Salon ✦</span>
          <h1 className="hero-title">Luxury Beauty &<br /><em>Bridal Salon in Jaipur</em></h1>
          <p className="hero-subtitle">
            Experience premium beauty, bridal makeup, hair styling, skincare, manicure, pedicure, and luxury salon services at The Looklive Salon.
          </p>
          <div className="hero-btns">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary hero-btn-wa">
              📲 Book on WhatsApp
            </a>
            <button className="btn-outline" onClick={scrollToServices}>
              View Services ↓
            </button>
          </div>
        </motion.div>

        {/* Trust Cards */}
        <motion.div
          className="trust-cards desktop-trust-cards"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {trustCards.map((card, i) => (
            <div key={i} className="trust-card">
              <span className="trust-icon">{card.icon}</span>
              <span className="trust-value">{card.value}</span>
              <span className="trust-label">{card.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${i === current ? ' active' : ''}`}
            onClick={() => { setCurrent(i); setPaused(true); setTimeout(() => setPaused(false), 8000) }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <motion.div
        className="scroll-hint"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="scroll-line" />
        <span>Scroll</span>
      </motion.div>
      </section>

      {/* Mobile Trust Cards Section */}
      <section className="mobile-trust-section">
        {trustCards.map((card, i) => (
          <div key={`mobile-${i}`} className="trust-card">
            <span className="trust-icon">{card.icon}</span>
            <span className="trust-value">{card.value}</span>
            <span className="trust-label">{card.label}</span>
          </div>
        ))}
      </section>
    </>
  )
}
