import { useState } from 'react'
import { motion } from 'framer-motion'
import './Services.css'

const WA = 'https://wa.me/918432800855?text=Hi%2C%20I%20want%20to%20book%20a%20service.'

const categories = [
  {
    id: 'waxing',
    icon: '✨',
    title: 'Waxing Services',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
    desc: 'Professional body and face waxing using premium Rica and Honey wax for smooth skin.',
    services: [
      'Rica Full Body Wax', 'Rica Full Hands Wax', 'Rica Underarms Wax', 'Rica Full Legs Wax', 
      'Rica Half Legs Wax', 'Honey Full Hands Wax', 'Honey Full Legs Wax', 'Honey Half Legs Wax', 
      'Honey Underarms Wax', 'Brazilian Waxing', 'Face Waxing Full/Area', 'Bikini hair removal',
      'Facial hair removal', 'Arm hair removal', 'Leg hair removal', 'Lip hair removal',
      'Neck hair removal', 'Stomach hair removal'
    ],
  },
  {
    id: 'threading',
    icon: '🧵',
    title: 'Eyebrow & Threading',
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    desc: 'Expert eyebrow shaping and hair threading for a clean, professional look.',
    services: [
      'Eyebrow beautification', 'Eyebrow shaping', 'Eyebrow threading', 
      'Eyebrow hair removal', 'Eyebrow waxing', 'Hair threading'
    ],
  },
  {
    id: 'facial',
    icon: '🌸',
    title: 'Facial & Skin Care',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
    desc: 'Luxurious facials and advanced skin care treatments for a glowing radiance.',
    services: [
      'O3+ Signature Facial', 'Gold Luxury Facial', 'Natural Fruit Facial', 
      'Customized Signature Facial', 'Brightening & Radiance Facial', 'D Tan Facial', 
      'D Tan Face Pack', 'Anti-aging facial', 'Aromatherapy facial', 'Basic facial', 
      'Facial massage', 'HydraFacial', 'Gold facial', 'Body Polishing'
    ],
  },
  {
    id: 'hair',
    icon: '💇',
    title: 'Hair Services',
    img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80',
    desc: 'Expert haircut, styling, and hair care services tailored to your hair type.',
    services: [
      'Haircut', 'Hairstyling', 'Hair Color', 'Hair Spa', 
      'Shampoo & conditioning', 'Relaxing Hair Oil Massage', 'Natural Henna Application'
    ],
  },
  {
    id: 'makeup',
    icon: '💄',
    title: 'Makeup Services',
    img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80',
    desc: 'Flawless makeup for weddings, parties, and events by professional artists.',
    services: [
      'Bridal Makeup', 'Party/Event Makeup', 'Clean makeup', 
      'Eye make-up', 'Engagement Makeup', 'Reception Makeup'
    ],
  },
  {
    id: 'hand-feet',
    icon: '💅',
    title: 'Hand & Feet Care',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80',
    desc: 'Pamper your hands and feet with our relaxing manicure and pedicure treatments.',
    services: [
      'Classic Manicure', 'Spa Manicure', 'Classic Pedicure', 'Spa Pedicure',
      'Nail Art', 'Gel Polish', 'Acrylic Extensions'
    ],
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
