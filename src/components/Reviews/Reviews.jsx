import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Reviews.css'

const reviews = [
  {
    name: 'Neha Sharma',
    rating: 5,
    date: 'Recent',
    avatar: 'N',
    text: 'Best experience, must visit!! Do get the facials, body & hair massages!',
  },
  {
    name: 'Pooja Verma',
    rating: 5,
    date: 'Recent',
    avatar: 'P',
    text: 'One of the best salons in Jaipur. The beautician here is very knowledgeable and experienced. You should definitely try her O3 facial and massage!',
  },
  {
    name: 'Anjali Gupta',
    rating: 5,
    date: 'Recent',
    avatar: 'A',
    text: 'I have done pedicure and de tan facial services, very satisfied. Highly recommend!',
  },
  {
    name: 'Sneha Rao',
    rating: 5,
    date: 'Recent',
    avatar: 'S',
    text: 'Reasonable rate and good product use, owner behaviour very good 😊',
  },
]

const Stars = ({ count }) => '★'.repeat(count) + '☆'.repeat(5 - count)

export default function Reviews() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => setCurrent(c => (c + 1) % reviews.length), [])

  useEffect(() => {
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next])

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <motion.div
          className="reviews-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label">Happy Clients</div>
          <h2 className="section-title">What Our <span>Clients Say</span></h2>
        </motion.div>

        <div className="reviews-layout">
          {/* Rating Summary */}
          <motion.div
            className="rating-summary"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="rating-big">4.9</div>
            <div className="rating-stars-big">★★★★★</div>
            <div className="rating-count">Based on 143+ Google Reviews</div>
            <div className="rating-bars">
              {[
                { label: '5 stars', pct: 92 },
                { label: '4 stars', pct: 6 },
                { label: '3 stars', pct: 1 },
                { label: '2 stars', pct: 0 },
                { label: '1 star', pct: 1 },
              ].map(b => (
                <div key={b.label} className="bar-row">
                  <span className="bar-label">{b.label}</span>
                  <div className="bar-track">
                    <motion.div
                      className="bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                  <span className="bar-pct">{b.pct}%</span>
                </div>
              ))}
            </div>
            <div className="google-badge">
              <span className="g-icon">G</span>
              <span>Google Reviews</span>
            </div>
          </motion.div>

          {/* Testimonial Slider */}
          <motion.div
            className="testimonial-slider"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="testimonial-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.55 }}
              >
                <div className="t-quote">"</div>
                <p className="t-text">{reviews[current].text}</p>
                <div className="t-footer">
                  <div className="t-avatar">{reviews[current].avatar}</div>
                  <div>
                    <div className="t-name">{reviews[current].name}</div>
                    <div className="t-meta">
                      <span className="t-stars">{Stars(reviews[current].rating)}</span>
                      <span className="t-date">{reviews[current].date}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="t-dots">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot${i === current ? ' active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>

            {/* All cards mini */}
            <div className="mini-reviews">
              {reviews.map((r, i) => (
                <div
                  key={i}
                  className={`mini-review${i === current ? ' active' : ''}`}
                  onClick={() => setCurrent(i)}
                >
                  <span className="mini-avatar">{r.avatar}</span>
                  <div>
                    <div className="mini-name">{r.name}</div>
                    <div className="mini-stars">★★★★★</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
