import './Footer.css'

const WA = 'https://wa.me/918432800855?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment.'
const CALL = 'tel:+918432800855'

const quickLinks = ['Home', 'About', 'Services', 'Bridal', 'Gallery', 'Reviews', 'Contact']
const popularServices = [
  'Bridal Makeup', 'O3+ Signature Facial', 'Rica Full Body Wax',
  'Hair Spa', 'Gold Luxury Facial', 'Spa Manicure & Pedicure',
]

const scrollTo = (id) => {
  const el = document.getElementById(id.toLowerCase())
  if (el) {
    const yOffset = -70;
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

export default function Footer() {
  return (
    <footer className="footer">
      {/* Top CTA Banner */}
      <div className="footer-cta-banner">
        <div className="container footer-cta-inner">
          <div className="footer-cta-text">
            <h3>Ready for a Premium Salon Experience?</h3>
            <p>Book your appointment now — walk in or book via WhatsApp!</p>
          </div>
          <div className="footer-cta-btns">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary">
              📲 Book on WhatsApp
            </a>
            <a href={CALL} className="footer-call-btn">
              📞 Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-icon">◆</span>
              <div>
                <span className="footer-logo-name">The Looklive</span>
                <span className="footer-logo-tag">Salon</span>
              </div>
            </div>
            <p className="footer-desc">
              A trusted females-only premium beauty parlour in Jaipur offering bridal makeup,
              facials, waxing, hair spa, manicure, pedicure and spa services since years.
            </p>
            <div className="footer-rating">
              <span className="footer-stars">★★★★★</span>
              <span>4.9 Google Rating · 143+ Reviews</span>
            </div>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook" className="social-icon">f</a>
              <a href="#" aria-label="Instagram" className="social-icon">ig</a>
              <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-icon wa">wa</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map(link => (
                <li key={link}>
                  <button onClick={() => scrollTo(link)} className="footer-link-btn">
                    ◆ {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Services */}
          <div className="footer-col">
            <h4 className="footer-col-title">Popular Services</h4>
            <ul className="footer-links">
              {popularServices.map(s => (
                <li key={s}>
                  <span className="footer-service-item">◆ {s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-col">
            <h4 className="footer-col-title">Visit Us</h4>
            <div className="footer-info">
              <div className="footer-info-row">
                <span>📍</span>
                <span>32, JP Phatak Upas, Jai Kishan Colony,<br />Ambedkar Nagar, Tonk Phatak, Jaipur, Rajasthan 302015</span>
              </div>
              <div className="footer-info-row">
                <span>⏰</span>
                <span>Open Daily • Closes 8 PM</span>
              </div>
              <div className="footer-info-row">
                <span>👩</span>
                <span>Females Only Salon</span>
              </div>
              <div className="footer-info-row">
                <span>📲</span>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="footer-wa-link">
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} The Looklive Salon, Jaipur. All Rights Reserved.</p>
          <p className="footer-bottom-tag">Females Only · Beauty Parlour · Jaipur, Rajasthan</p>
        </div>
      </div>
    </footer>
  )
}
