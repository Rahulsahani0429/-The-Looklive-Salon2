import PageHero from '../components/PageHero/PageHero'
import Contact from '../components/Contact/Contact'

export default function ContactPage() {
  const slides = [
    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1920&q=80'
  ]

  return (
    <main>
      <PageHero 
        slides={slides} 
        label="Get in Touch" 
        title="Contact" 
        titleSpan="Us" 
        subtitle="We'd love to hear from you. Visit us or book your appointment today." 
      />
      <Contact />
    </main>
  )
}
