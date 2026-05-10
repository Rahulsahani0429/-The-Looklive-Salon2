import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const navLinks = ['Home', 'About', 'Services', 'Bridal', 'Gallery', 'Reviews', 'Contact']

const WA_LINK = 'https://wa.me/918432800855?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20The%20Looklive%20Salon.'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (id) => {
    setMenuOpen(false)
    setTimeout(() => {
      const el = document.getElementById(id.toLowerCase())
      if (el) {
        const yOffset = -70;
        const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 50)
  }

  return (
    <>
      <header className={`navbar${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
        <div className="navbar-inner container">
          {/* Logo */}
          <button className="nav-logo" onClick={() => scrollTo('home')} aria-label="Go to home">
            <span className="logo-diamond">◆</span>
            <div className="logo-text-wrap">
              <span className="logo-name">The Looklive</span>
              <span className="logo-tag">Salon</span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="nav-links" aria-label="Main navigation">
            {navLinks.map(link => (
              <button key={link} className="nav-link" onClick={() => scrollTo(link)}>
                {link}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="nav-cta btn-primary">
            Book Appointment
          </a>

          {/* Hamburger */}
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <div className="mobile-menu-inner">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link}
                    className="mobile-nav-link"
                    onClick={() => scrollTo(link)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    {link}
                  </motion.button>
                ))}
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary mobile-cta" onClick={() => setMenuOpen(false)}>
                  📲 Book on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
