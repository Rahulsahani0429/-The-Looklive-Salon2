import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../Hero/Hero.css' // We can reuse the same Hero css styles for consistency!
import './PageHero.css'

export default function PageHero({ slides, label, title, titleSpan, subtitle }) {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next, paused])

  return (
    <section className="hero page-hero">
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
              src={slides[current]}
              alt={`Slide ${current}`}
              className="hero-img"
              loading={current === 0 ? 'eager' : 'lazy'}
            />
          </motion.div>
        </AnimatePresence>
        <div className="hero-overlay" />
      </div>

      {/* Content */}
      <div className="hero-content container page-hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="hero-label">✦ {label} ✦</span>
          <h1 className="hero-title">{title} {titleSpan && <em><br />{titleSpan}</em>}</h1>
          <p className="hero-subtitle">{subtitle}</p>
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
    </section>
  )
}
