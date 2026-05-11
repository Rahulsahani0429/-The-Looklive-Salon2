import PageHero from '../components/PageHero/PageHero'
import Reviews from '../components/Reviews/Reviews'

export default function ReviewsPage() {
  const slides = [
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80'
  ]

  return (
    <main>
      <PageHero 
        slides={slides} 
        label="Testimonials" 
        title="Client" 
        titleSpan="Reviews" 
        subtitle="Read what our happy clients have to say about their luxurious experience with us." 
      />
      <Reviews />
    </main>
  )
}
