import { useState } from 'react'
import { motion } from 'framer-motion'
import './Contact.css'

const WA = 'https://wa.me/918432800855?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment.'
const MAP_EMBED = 'https://maps.google.com/maps?q=The%20Looklive%20Salon,%2032,%20JP%20Pathak%20Upas,%20Jai%20Kishan%20Colony,%20Ambedkar%20Nagar,%20Tonk%20Phatak,%20Jaipur,%20Rajasthan%20302015&t=&z=15&ie=UTF8&iwloc=&output=embed'

const services = [
  'Waxing Services', 'Eyebrow Threading', 'Facials & Skin Care',
  'Hair Services', 'Bridal Makeup', 'Party/Event Makeup',
  'Manicure & Pedicure', 'Hair Spa', 'Other',
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Hi, I'd like to book an appointment at The Looklive Salon.%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A*Service:* ${form.service}%0A*Preferred Date:* ${form.date}%0A*Message:* ${form.message}`
    window.open(`https://wa.me/918432800855?text=${msg}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          className="contact-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Book Your <span>Appointment</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto 56px' }}>
            Ready for a luxurious beauty experience? Visit us or book directly on WhatsApp.
          </p>
        </motion.div>

        <div className="contact-layout">
          {/* Left: Map + Info */}
          <motion.div
            className="contact-left"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {/* Map */}
            <div className="map-wrap">
              <iframe
                title="The Looklive Salon Location"
                src={MAP_EMBED}
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://maps.google.com/?q=The+Looklive+Salon+32+JP+Pathak+Upas+Jai+Kishan+Colony+Ambedkar+Nagar+Tonk+Phatak+Jaipur+Rajasthan+302015"
                target="_blank"
                rel="noopener noreferrer"
                className="map-directions-btn btn-primary"
              >
                📍 Get Directions
              </a>
            </div>

            {/* Info Cards */}
            <div className="contact-info-cards">
              <div className="info-card">
                <span className="info-icon">📍</span>
                <div>
                  <div className="info-label">Address</div>
                  <div className="info-value">32, JP Pathak Upas, Jai Kishan Colony,<br />Ambedkar Nagar, Tonk Phatak, Jaipur, Rajasthan 302015</div>
                </div>
              </div>
              <div className="info-card">
                <span className="info-icon">⏰</span>
                <div>
                  <div className="info-label">Opening Hours</div>
                  <div className="info-value">Open Daily • Closes 8 PM</div>
                </div>
              </div>
              <div className="info-card">
                <span className="info-icon">⭐</span>
                <div>
                  <div className="info-label">Google Rating</div>
                  <div className="info-value">4.9 ★★★★★ · 143+ Reviews<br />Females Only Salon</div>
                </div>
              </div>
              <div className="info-card">
                <span className="info-icon">📲</span>
                <div>
                  <div className="info-label">Book on WhatsApp</div>
                  <a href={WA} target="_blank" rel="noopener noreferrer" className="info-wa-link">
                    Chat & Book Now →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="contact-form-wrap"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="contact-form-card">
              <h3 className="form-title">Request an Appointment</h3>
              <p className="form-subtitle">Fill the form below and we'll confirm via WhatsApp.</p>

              {submitted && (
                <div className="success-msg">
                  ✅ Thank you! Redirecting you to WhatsApp to confirm your booking.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 84328 00855"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="service">Select Service *</label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose a service...</option>
                      {services.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="date">Preferred Date</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Any specific requirements or questions..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-primary form-submit-btn">
                  📲 Submit via WhatsApp
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
