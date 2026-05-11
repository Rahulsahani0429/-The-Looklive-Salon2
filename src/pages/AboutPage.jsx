import PageHero from '../components/PageHero/PageHero'
import About from '../components/About/About'

export default function AboutPage() {
  const slides = [
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1920&q=80'
  ]

  return (
    <main>
      <PageHero 
        slides={slides} 
        label="About Us" 
        title="Our Story" 
        titleSpan="The Looklive Salon" 
        subtitle="Discover our passion for premium female beauty services in Jaipur." 
      />
      <About />
      <section className="container" style={{ padding: '4rem 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontFamily: 'var(--font-heading)' }}>Mission & Vision</h2>
        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.8' }}>
          Our mission is to provide the highest quality beauty, bridal, and spa services in a safe, hygienic, and relaxing environment exclusively for females. We aim to empower women by enhancing their natural beauty using premium products and modern techniques.
        </p>
      </section>
    </main>
  )
}
