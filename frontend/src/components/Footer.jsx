import { motion } from 'framer-motion';
import { BsGeoAlt, BsTelephone, BsClock, BsInstagram, BsFacebook, BsTwitter } from 'react-icons/bs';

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Book Appointment', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault();
    const section = document.querySelector(href);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-black border-t border-primary-border">
      <div className="container-custom py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-display text-primary-gold text-xl font-bold tracking-[2px] mb-4">
              KIGALI CLIPPER ZONE
            </h4>
            <p className="text-primary-gray text-sm leading-relaxed">
              Professional barbershop in Kigali, Rwanda. Premium haircuts, styling, 
              coloring, and beard grooming services. Look sharp, feel confident.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary-gray hover:text-primary-gold transition-colors">
                <BsInstagram size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary-gray hover:text-primary-gold transition-colors">
                <BsFacebook size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-primary-gray hover:text-primary-gold transition-colors">
                <BsTwitter size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-display text-primary-white text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-primary-gray text-sm hover:text-primary-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-display text-primary-white text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-primary-gray text-sm">
                <BsGeoAlt className="text-primary-gold mt-1 shrink-0" />
                <span>La Bonne Adresse, KN 2 Roundabout, Kigali</span>
              </li>
              <li className="flex items-center gap-3 text-primary-gray text-sm">
                <BsTelephone className="text-primary-gold shrink-0" />
                <a href="tel:+250788295833" className="hover:text-primary-gold transition-colors">+250 788 295 833</a>
              </li>
              <li className="flex items-start gap-3 text-primary-gray text-sm">
                <BsClock className="text-primary-gold mt-1 shrink-0" />
                <span>Open Daily · 7:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-display text-primary-white text-lg mb-4">Rating</h4>
            <div className="bg-primary-dark border border-primary-border p-4 text-center">
              <div className="text-primary-gold text-3xl font-display font-bold">4.2</div>
              <div className="flex items-center justify-center gap-1 text-primary-gold text-sm my-1">
                <BsStarFill />
                <BsStarFill />
                <BsStarFill />
                <BsStarFill />
                <BsStarHalf />
              </div>
              <p className="text-primary-gray text-xs">based on 253 Google Reviews</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-primary-border py-6">
        <div className="container-custom text-center">
          <p className="text-primary-gray/60 text-xs">
            &copy; {new Date().getFullYear()} Kigali Clipper Zone Salon. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function BsStarFill() {
  return <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em"><path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"></path></svg>;
}

function BsStarHalf() {
  return <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em"><path d="M5.354 5.119 7.538.792A.516.516 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.548.548 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.52.52 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.58.58 0 0 1 .085-.302.513.513 0 0 1 .37-.245l4.898-.696zM8 12.027a.5.5 0 0 1 .232.056l3.68 1.894-.694-3.957a.565.565 0 0 1 .162-.505l2.907-2.77-4.052-.576a.525.525 0 0 1-.393-.288L8.001 2.223 8 2.226v9.8z"></path></svg>;
}
