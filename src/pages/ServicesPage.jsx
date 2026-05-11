import PageHero from '../components/PageHero/PageHero'
import Services from '../components/Services/Services'
import PremiumHighlights from '../components/PremiumHighlights/PremiumHighlights'

export default function ServicesPage() {
  const slides = [
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1920&q=80'
  ]

  return (
    <main>
      <PageHero 
        slides={slides} 
        label="Our Services" 
        title="Premium Beauty" 
        titleSpan="Services" 
        subtitle="Explore our comprehensive range of luxury facial, waxing, and hair care services." 
      />
      <PremiumHighlights />
      <Services />
    </main>
  )
}
