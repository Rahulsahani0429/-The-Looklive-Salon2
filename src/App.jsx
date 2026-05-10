import './index.css'
import MarqueeBar from './components/MarqueeBar/MarqueeBar'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Services from './components/Services/Services'
import PremiumHighlights from './components/PremiumHighlights/PremiumHighlights'
import Bridal from './components/Bridal/Bridal'
import Gallery from './components/Gallery/Gallery'
import Reviews from './components/Reviews/Reviews'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import StickyButtons from './components/StickyButtons/StickyButtons'

function App() {
  return (
    <>
      <MarqueeBar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <PremiumHighlights />
        <Bridal />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <StickyButtons />
    </>
  )
}

export default App
