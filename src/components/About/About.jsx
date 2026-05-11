import { motion } from 'framer-motion'
import './About.css'

const features = [
  { icon: '👩', title: 'Females Only Salon' },
  { icon: '💎', title: 'Professional Beauticians' },
  { icon: '✨', title: 'Premium Facial Services' },
  { icon: '💍', title: 'Bridal & Party Makeup' },
  { icon: '🌸', title: 'Clean Ambience' },
  { icon: '⭐', title: 'Trusted by 143+ Reviewers' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        {/* Image Collage */}
        <motion.div
          className="about-images"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="img-grid">
            <div className="img-card img-big">
              <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80" alt="Luxury salon interior" />
            </div>
            <div className="img-card img-small-top">
              <img src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80" alt="Bridal makeup" />
            </div>
            <div className="img-card img-small-bottom">
              <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80" alt="Facial treatment" />
            </div>
          </div>
          <div className="about-rating-badge">
            <span className="badge-star">★</span>
            <span className="badge-num">4.9</span>
            <span className="badge-text">Google Rating</span>
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          className="about-text"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="section-label">Our Story</div>
          <h2 className="section-title">
            Premium Ladies Beauty Salon<br />
            <span>in Jaipur</span>
          </h2>
          <p className="about-desc">
            The Looklive Salon is a trusted females-only beauty parlour in Jaipur offering
            professional salon, spa, skin care, waxing, bridal makeup, hair styling, facials, manicure,
            pedicure and beauty services with a relaxing and hygienic experience. Located at JP Pathak Upas,
            Tonk Phatak, we are your go-to destination for all beauty needs in Jaipur.
          </p>
          <div className="about-features">
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="about-feature"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
              >
                <span className="feature-icon">{f.icon}</span>
                <span className="feature-title">{f.title}</span>
              </motion.div>
            ))}
          </div>
          <div className="about-actions">
            <a
              href="https://wa.me/918432800855?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book an Appointment
            </a>
            <a
              href="https://maps.google.com/?q=The+Looklive+Salon+32+JP+Pathak+Upas+Jai+Kishan+Colony+Ambedkar+Nagar+Tonk+Phatak+Jaipur+Rajasthan+302015"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark"
            >
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
