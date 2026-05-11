import PageHero from '../components/PageHero/PageHero'
import Bridal from '../components/Bridal/Bridal'

export default function BridalPage() {
  const slides = [
    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80'
  ]

  return (
    <main>
      <PageHero 
        slides={slides} 
        label="Bridal Makeup" 
        title="Luxury Bridal" 
        titleSpan="Transformations" 
        subtitle="Look your absolute best on your special day with our expert bridal makeup services." 
      />
      <Bridal />
    </main>
  )
}
