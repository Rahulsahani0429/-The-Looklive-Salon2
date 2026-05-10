import { useState } from 'react'
import { motion } from 'framer-motion'
import './Services.css'

const WA = 'https://wa.me/918432800855?text=Hi%2C%20I%20want%20to%20book%20a%20service.'

const categories = [
  {
    id: 'bridal-makeup',
    icon: '💄',
    title: 'Bridal Makeup',
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80',
    desc: 'Stunning bridal makeup by expert artists using premium products.',
    services: ['HD Bridal Makeup', 'Airbrush Makeup', 'Pre-Bridal Packages'],
  },
  {
    id: 'hair-styling',
    icon: '💫',
    title: 'Hair Styling',
    img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',
    desc: 'Expert hair styling for all occasions.',
    services: ['Blow Dry', 'Curls', 'Updos', 'Straightening'],
  },
  {
    id: 'hair-smoothening',
    icon: '✨',
    title: 'Hair Smoothening',
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    desc: 'Get silky, smooth, and manageable hair with our premium smoothening treatments.',
    services: ['L\'Oreal Smoothening', 'Matrix Smoothening', 'Permanent Straightening'],
  },
  {
    id: 'keratin-treatment',
    icon: '💎',
    title: 'Keratin Treatment',
    img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80',
    desc: 'Restore your hair\'s natural shine and strength with keratin.',
    services: ['Brazilian Keratin', 'Hair Botox', 'Frizz Control'],
  },
  {
    id: 'facial-cleanup',
    icon: '🌸',
    title: 'Facial & Cleanup',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
    desc: 'Deep cleansing and rejuvenating facials for glowing skin.',
    services: ['O3+ Facial', 'Gold Facial', 'D-Tan Cleanup', 'HydraFacial'],
  },
  {
    id: 'manicure-pedicure',
    icon: '💅',
    title: 'Manicure & Pedicure',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80',
    desc: 'Relaxing treatments for perfectly groomed hands and feet.',
    services: ['Classic Manicure', 'Spa Pedicure', 'Paraffin Wax Treatment'],
  },
  {
    id: 'nail-art',
    icon: '🎨',
    title: 'Nail Art',
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    desc: 'Creative and beautiful nail art designs by experts.',
    services: ['Gel Polish', 'Acrylic Extensions', '3D Nail Art', 'French Manicure'],
  },
  {
    id: 'hair-spa',
    icon: '💆',
    title: 'Hair Spa',
    img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',
    desc: 'Nourishing hair spa treatments for healthy roots and shiny lengths.',
    services: ['Anti-Dandruff Spa', 'Hair Fall Control Spa', 'Deep Conditioning'],
  },
  {
    id: 'party-makeup',
    icon: '🎉',
    title: 'Party Makeup',
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80',
    desc: 'Stand out at any event with our flawless party makeup.',
    services: ['Light Party Makeup', 'Heavy Glam Makeup', 'Saree Draping'],
  },
  {
    id: 'skin-treatment',
    icon: '🌿',
    title: 'Skin Treatment',
    img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80',
    desc: 'Advanced skincare treatments for various skin concerns.',
    services: ['Acne Treatment', 'Pigmentation Control', 'Skin Polishing'],
  },
  {
    id: 'hair-coloring',
    icon: '🎨',
    title: 'Hair Coloring',
    img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',
    desc: 'Trendy hair colors and highlights to transform your look.',
    services: ['Global Color', 'Highlights', 'Balayage', 'Root Touch-up'],
  },
  {
    id: 'eyebrow-waxing',
    icon: '✨',
    title: 'Eyebrow & Waxing',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
    desc: 'Painless waxing and perfect eyebrow threading.',
    services: ['Full Body Wax (Rica/Honey)', 'Eyebrow Threading', 'Upper Lip'],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
}

export default function Services() {
  const [expanded, setExpanded] = useState({})

  const toggle = (id) => setExpanded(v => ({ ...v, [id]: !v[id] }))

  return (
    <section id="services" className="services-section">
      <div className="container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label">What We Offer</div>
          <h2 className="section-title">Our <span>Premium Services</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            From bridal makeup to relaxing spa treatments — every service crafted for the modern woman.
          </p>
        </motion.div>

        <div className="services-grid">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              className="service-card"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(45,18,8,0.18)' }}
            >
              <div className="service-img-wrap">
                <img src={cat.img} alt={cat.title} className="service-img" />
                <div className="service-img-overlay" />
                <span className="service-cat-icon">{cat.icon}</span>
              </div>
              <div className="service-body">
                <h3 className="service-title">{cat.title}</h3>
                <p className="service-desc">{cat.desc}</p>
                <div className={`service-list-wrap${expanded[cat.id] ? ' open' : ''}`}>
                  <ul className="service-list">
                    {cat.services.map((s, j) => (
                      <li key={j}><span className="s-dot">◆</span>{s}</li>
                    ))}
                  </ul>
                </div>
                <button
                  className="service-expand-btn"
                  onClick={() => toggle(cat.id)}
                >
                  {expanded[cat.id] ? '▲ Show Less' : `▼ View All ${cat.services.length} Services`}
                </button>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary service-book-btn">
                  Book Service
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
