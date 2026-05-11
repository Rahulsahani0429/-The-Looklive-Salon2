import Hero from '../components/Hero/Hero'
import About from '../components/About/About'
import Services from '../components/Services/Services'
import PremiumHighlights from '../components/PremiumHighlights/PremiumHighlights'
import Bridal from '../components/Bridal/Bridal'
import Gallery from '../components/Gallery/Gallery'
import Reviews from '../components/Reviews/Reviews'
import Contact from '../components/Contact/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <PremiumHighlights />
      <Bridal />
      <Gallery />
      <Reviews />
      <Contact />
    </>
  )
}
