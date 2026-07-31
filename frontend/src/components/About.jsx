import { motion } from 'framer-motion';
import { BsStarFill, BsStarHalf } from 'react-icons/bs';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

export default function About() {
  return (
    <section id="about" className="section-padding bg-primary-dark">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div {...fadeInUp}>
            <p className="section-subtitle">ABOUT US</p>
            <h2 className="section-title mb-6">
              WHERE EVERY CUT <br />
              <span className="text-primary-gold">IS A STATEMENT</span>
            </h2>
            <div className="space-y-4 text-primary-gray leading-relaxed">
              <p>
                Kigali Clipper Zone is a professional barbershop specializing in quality haircuts, 
                styling, hair coloring, beard grooming, and modern men's grooming services. Our mission 
                is to help every client look sharp, confident, and stylish.
              </p>
              <p>
                Located at La Bonne Adresse, KN 2 Roundabout in Kigali, we pride ourselves on our 
                skilled barbers, modern equipment, premium products, and unwavering commitment to 
                customer satisfaction. Every client who sits in our chair receives personalized 
                attention and top-tier service.
              </p>
              <p>
                From executive cuts and clean fades to hot shaves and beard sculpting — our master 
                barbers bring years of combined craft to every appointment.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-1 text-primary-gold">
                <BsStarFill size={20} />
                <BsStarFill size={20} />
                <BsStarFill size={20} />
                <BsStarFill size={20} />
                <BsStarHalf size={20} />
              </div>
              <div>
                <span className="text-primary-white font-bold text-lg">4.2</span>
                <span className="text-primary-gray text-sm ml-1">/ 5 · 253 Google Reviews</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="bg-primary-black border border-primary-border p-6 text-center card-hover hover:border-primary-gold">
                <h3 className="font-display text-3xl md:text-4xl text-primary-gold font-bold">8+</h3>
                <p className="text-primary-gray text-xs uppercase tracking-[2px] mt-1">Premium Services</p>
              </div>
              <div className="bg-primary-black border border-primary-border p-6 text-center card-hover hover:border-primary-gold">
                <h3 className="font-display text-3xl md:text-4xl text-primary-gold font-bold">4+</h3>
                <p className="text-primary-gray text-xs uppercase tracking-[2px] mt-1">Expert Barbers</p>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-primary-black border border-primary-border p-6 text-center card-hover hover:border-primary-gold">
                <h3 className="font-display text-3xl md:text-4xl text-primary-gold font-bold">500+</h3>
                <p className="text-primary-gray text-xs uppercase tracking-[2px] mt-1">Happy Clients</p>
              </div>
              <div className="bg-primary-black border border-primary-border p-6 text-center card-hover hover:border-primary-gold">
                <h3 className="font-display text-3xl md:text-4xl text-primary-gold font-bold">7/7</h3>
                <p className="text-primary-gray text-xs uppercase tracking-[2px] mt-1">Days Open</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
