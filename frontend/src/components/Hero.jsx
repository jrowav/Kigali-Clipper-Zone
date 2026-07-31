import { motion } from 'framer-motion';
import { BsWhatsapp } from 'react-icons/bs';

export default function Hero() {
  const scrollToBooking = (e) => {
    e.preventDefault();
    const section = document.querySelector('#booking');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent('Hello Kigali Clipper Zone, I would like to book an appointment.');
    window.open(`https://wa.me/250788295833?text=${msg}`, '_blank');
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90 z-10" />

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,168,67,0.15)_0%,_transparent_70%)]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-gold/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-gold/5 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-primary-gold font-semibold tracking-[4px] text-xs md:text-sm uppercase mb-4"
        >
          Professional Styling, Coloring & Grooming Services
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-primary-white font-bold leading-tight mb-6"
        >
          Kigali's Premium
          <br />
          <span className="text-primary-gold">Barbershop</span> Experience
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-primary-gray text-base md:text-lg mb-10 max-w-2xl mx-auto"
        >
          Professional Haircuts, Styling, Coloring & Grooming Services
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#booking"
            onClick={scrollToBooking}
            className="gold-btn w-full sm:w-auto text-center"
          >
            Book Appointment
          </a>
          <a
            href="#whatsapp"
            onClick={openWhatsApp}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-3 md:px-10 md:py-4 
                       font-bold uppercase tracking-[2px] text-xs md:text-sm border border-[#25D366]
                       transition-all duration-300 ease-in-out cursor-pointer hover:bg-transparent hover:text-[#25D366]"
          >
            <BsWhatsapp size={18} />
            Contact on WhatsApp
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-primary-gold/50 rounded-full flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-3 bg-primary-gold rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
