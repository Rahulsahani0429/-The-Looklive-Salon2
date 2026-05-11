import PageHero from '../components/PageHero/PageHero'
import Gallery from '../components/Gallery/Gallery'

export default function GalleryPage() {
  const slides = [
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1920&q=80'
  ]

  return (
    <main>
      <PageHero 
        slides={slides} 
        label="Our Gallery" 
        title="Beautiful" 
        titleSpan="Transformations" 
        subtitle="Browse through our portfolio of premium beauty, bridal, and salon services." 
      />
      <Gallery />
    </main>
  )
}
