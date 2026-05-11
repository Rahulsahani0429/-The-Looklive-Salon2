import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Gallery.css'

const filters = ['All', 'Hair', 'Makeup', 'Facial', 'Waxing', 'Nails', 'Bridal', 'Salon Interior']

const galleryItems = [
  { category: 'Hair',     img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',   alt: 'Hair styling',          size: 'tall' },
  { category: 'Makeup',   img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80',   alt: 'Bridal makeup',         size: 'normal' },
  { category: 'Facial',   img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',   alt: 'Facial treatment',      size: 'normal' },
  { category: 'Bridal',   img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',   alt: 'Bridal session',        size: 'tall' },
  { category: 'Nails',    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80',   alt: 'Manicure',              size: 'normal' },
  { category: 'Salon Interior', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',     alt: 'Salon interior',        size: 'wide' },
  { category: 'Waxing',   img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80',   alt: 'Waxing service',        size: 'normal' },
  { category: 'Makeup',   img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80',   alt: 'Wedding makeup',        size: 'normal' },
  { category: 'Hair',     img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',   alt: 'Hair treatment',        size: 'tall' },
  { category: 'Facial',   img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',     alt: 'Skin care',             size: 'normal' },
  { category: 'Bridal',   img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',  alt: 'Bridal beauty',         size: 'normal' },
  { category: 'Nails',    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80',   alt: 'Pedicure',              size: 'wide' },
]

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All' ? galleryItems : galleryItems.filter(g => g.category === active)

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <motion.div
          className="gallery-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label">Our Work</div>
          <h2 className="section-title">Beauty <span>Gallery</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto 36px' }}>
            A glimpse into the transformations and artistry at The Looklive Salon.
          </p>

          {/* Filters */}
          <div className="gallery-filters">
            {filters.map(f => (
              <button
                key={f}
                className={`gallery-filter-btn${active === f ? ' active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.alt + i}
                className={`gallery-item ${item.size}`}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.45 }}
                onClick={() => setLightbox(item)}
              >
                <img src={item.img} alt={item.alt} loading="lazy" />
                <div className="gallery-overlay">
                  <span className="gallery-zoom">🔍</span>
                  <span className="gallery-cat-tag">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox.img}
              alt={lightbox.alt}
              className="lightbox-img"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.35 }}
            />
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
