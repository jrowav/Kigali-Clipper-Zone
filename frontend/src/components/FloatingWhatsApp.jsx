import { motion } from 'framer-motion';
import { BsWhatsapp } from 'react-icons/bs';

export default function FloatingWhatsApp() {
  const openWhatsApp = () => {
    const msg = encodeURIComponent('Hello Kigali Clipper Zone, I would like to book an appointment.');
    window.open(`https://wa.me/250788295833?text=${msg}`, '_blank');
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 300 }}
      onClick={openWhatsApp}
      className="fixed bottom-20 md:bottom-6 right-4 z-50 bg-[#25D366] text-white p-3.5 rounded-full shadow-lg 
                 hover:bg-[#20BD5A] transition-colors shadow-[#25D366]/20"
      aria-label="Contact on WhatsApp"
    >
      <BsWhatsapp size={24} />
    </motion.button>
  );
}
