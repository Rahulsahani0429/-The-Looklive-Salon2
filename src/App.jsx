import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './index.css'
import MarqueeBar from './components/MarqueeBar/MarqueeBar'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import StickyButtons from './components/StickyButtons/StickyButtons'
import ScrollToTop from './components/ScrollToTop'

// Pages
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import BridalPage from './pages/BridalPage'
import GalleryPage from './pages/GalleryPage'
import ReviewsPage from './pages/ReviewsPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <MarqueeBar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/bridal" element={<BridalPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
      <StickyButtons />
    </Router>
  )
}

export default App
