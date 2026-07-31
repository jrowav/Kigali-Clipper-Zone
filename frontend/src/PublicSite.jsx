import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Map from './components/Map';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileBottomBar from './components/MobileBottomBar';
import BackToTop from './components/BackToTop';

function PublicSite() {
  return (
    <div className="min-h-screen bg-primary-black text-primary-gray">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Booking />
      <Testimonials />
      <Contact />
      <Map />
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
      <BackToTop />
    </div>
  );
}

export default PublicSite;
