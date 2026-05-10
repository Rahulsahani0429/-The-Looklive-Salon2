import { motion } from 'framer-motion'
import './PremiumHighlights.css'

const WA = 'https://wa.me/918432800855?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment.'

const highlights = [
  {
    tag: 'Skin Care Experts',
    title: 'Best Ladies Salon in Jaipur for Facials',
    desc: 'Experience the finest facial treatments at The Looklive Salon. Our expert beauticians use premium products including O3+, Gold Luxury, HydraFacial, and customized skin care treatments tailored to your skin type. Whether it\'s anti-aging, brightening, or deep hydration — we deliver a radiant glow that lasts.',
    img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80',
    reverse: false,
  },
  {
    tag: 'Bridal Specialists',
    title: 'Best Salon in Jaipur for Bridal Makeup',
    desc: 'Your wedding day deserves nothing less than perfection. Our bridal makeup artists at The Looklive Salon create breathtaking looks using HD makeup, airbrush techniques, and premium international brands. From traditional to contemporary bridal styles, we ensure you look and feel like royalty on your special day.',
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80',
    reverse: true,
  },
  {
    tag: 'Hair & Waxing',
    title: 'Best Salon in Jaipur for Waxing & Hair Care',
    desc: 'Smooth, flawless skin is just an appointment away. Our professional waxing services use Rica and Honey formulations for a gentle, long-lasting experience. Combined with our expert hair care services — haircuts, coloring, hair spa treatments and more — we offer a complete beauty transformation under one roof.',
    img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80',
    reverse: false,
  },
]

export default function PremiumHighlights() {
  return (
    <section className="highlights-section">
      {highlights.map((h, i) => (
        <div key={i} className={`highlight-block${h.reverse ? ' reverse' : ''}`}>
          <motion.div
            className="highlight-img-wrap"
            initial={{ opacity: 0, x: h.reverse ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <img src={h.img} alt={h.title} className="highlight-img" />
            <div className="highlight-img-decor" />
          </motion.div>
          <motion.div
            className="highlight-text"
            initial={{ opacity: 0, x: h.reverse ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="section-label">{h.tag}</div>
            <h2 className="section-title">{h.title}</h2>
            <p className="section-subtitle" style={{ maxWidth: '100%' }}>{h.desc}</p>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: '32px' }}>
              Book Appointment
            </a>
          </motion.div>
        </div>
      ))}
    </section>
  )
}
