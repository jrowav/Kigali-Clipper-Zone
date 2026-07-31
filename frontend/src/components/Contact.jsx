import { motion } from 'framer-motion';
import { BsWhatsapp, BsGeoAlt, BsTelephone, BsClock } from 'react-icons/bs';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function Contact() {
  const openWhatsApp = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent('Hello Kigali Clipper Zone, I would like to book an appointment.');
    window.open(`https://wa.me/250788295833?text=${msg}`, '_blank');
  };

  const openDirections = (e) => {
    e.preventDefault();
    window.open('https://maps.google.com/maps?q=La+Bonne+Adresse+KN+2+Roundabout+Kigali+Rwanda', '_blank');
  };

  return (
    <section id="contact" className="section-padding bg-primary-dark">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="section-subtitle">GET IN TOUCH</p>
          <h2 className="section-title">
            <span className="text-primary-gold">CONTACT</span> US
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div {...fadeInUp} className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="text-primary-gold text-xl mt-1">
                <BsGeoAlt />
              </div>
              <div>
                <h4 className="font-display text-primary-white text-lg mb-1">Address</h4>
                <p className="text-primary-gray text-sm">
                  La Bonne Adresse, KN 2 Roundabout<br />
                  Kigali, Rwanda
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-primary-gold text-xl mt-1">
                <BsTelephone />
              </div>
              <div>
                <h4 className="font-display text-primary-white text-lg mb-1">Phone</h4>
                <a href="tel:+250788295833" className="text-primary-gray text-sm hover:text-primary-gold transition-colors">
                  +250 788 295 833
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-primary-gold text-xl mt-1">
                <BsClock />
              </div>
              <div>
                <h4 className="font-display text-primary-white text-lg mb-1">Opening Hours</h4>
                <p className="text-primary-gray text-sm">
                  Open Daily · 7:00 AM – 11:00 PM
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#whatsapp"
                onClick={openWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 
                           font-bold uppercase tracking-[2px] text-xs border border-[#25D366]
                           transition-all duration-300 hover:bg-transparent hover:text-[#25D366]"
              >
                <BsWhatsapp size={18} />
                WhatsApp
              </a>
              <a
                href="#directions"
                onClick={openDirections}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-primary-gold text-primary-black px-6 py-3 
                           font-bold uppercase tracking-[2px] text-xs border border-primary-gold
                           transition-all duration-300 hover:bg-transparent hover:text-primary-gold"
              >
                <BsGeoAlt size={18} />
                Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-primary-black border border-primary-border p-6 md:p-8"
          >
            <h4 className="font-display text-primary-white text-xl mb-4">Send Us a Message</h4>
            <form
              action={`https://wa.me/250788295833`}
              method="get"
              target="_blank"
              className="space-y-4"
            >
              <input
                type="text"
                name="text"
                defaultValue="Hello Kigali Clipper Zone, I would like to book an appointment."
                className="w-full px-4 py-3 bg-primary-dark border border-primary-border text-primary-white placeholder-primary-gray/50 focus:outline-none focus:border-primary-gold transition-colors text-sm"
              />
              <button type="submit" className="gold-btn w-full">
                Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
