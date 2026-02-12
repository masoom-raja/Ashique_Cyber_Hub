import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/**
 * Home Page - Ashique Cyber Hub
 * 
 * Design Philosophy: Digital Modernism with Warm Accents
 * - Primary Color: Deep Teal (#0D7377) - Digital trust and modernity
 * - Secondary Color: Warm Saffron (#FF6B35) - Indian heritage and warmth
 * - Accent Color: Golden Yellow (#FFD60A) - Prosperity and government services
 * 
 * Typography:
 * - Headings: Poppins Bold (700) - Modern and friendly
 * - Body: Inter Regular (400) - Clean and readable
 * 
 * Layout: Asymmetric hero with staggered service cards
 * Animation: Smooth hover effects and scroll animations
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
