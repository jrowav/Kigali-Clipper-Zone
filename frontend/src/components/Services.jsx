import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { servicesAPI } from '../services/api';
import { BsScissors, BsArrowRight } from 'react-icons/bs';
import { GiBeard, GiComb, GiCutDiamond, GiSpray, GiStarSwirl, GiRazor, GiWaterDrop } from 'react-icons/gi';

const iconMap = {
  'Classic Haircut': BsScissors,
  'Fade Haircut': GiRazor,
  'Beard Trim': GiBeard,
  'Hair Styling': GiComb,
  'Hair Coloring': GiSpray,
  "Kids Haircut": GiStarSwirl,
  'VIP Grooming Package': GiCutDiamond,
  'Hair Wash & Treatment': GiWaterDrop,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function ServiceCard({ service, index }) {
  const Icon = iconMap[service.service_name] || BsScissors;
  const scrollToBooking = (e) => {
    e.preventDefault();
    const section = document.querySelector('#booking');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      variants={cardVariants}
      className="bg-primary-dark border border-primary-border p-6 md:p-8 card-hover group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="text-primary-gold text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
          <Icon />
        </div>
        <h3 className="font-display text-xl md:text-2xl text-primary-white mb-2">
          {service.service_name}
        </h3>
        <p className="text-primary-gray text-sm leading-relaxed mb-4">
          {service.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-display text-xl md:text-2xl text-primary-gold font-bold">
            {Number(service.price).toLocaleString()} RWF
          </span>
          <a
            href="#booking"
            onClick={scrollToBooking}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-primary-white 
                       group-hover:text-primary-gold transition-colors duration-300"
          >
            Book Now
            <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await servicesAPI.getAll();
        setServices(res.data.data);
      } catch (err) {
        console.error('Failed to load services');
        setServices([]);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <section id="services" className="section-padding bg-primary-black">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="section-subtitle">OUR SERVICES</p>
          <h2 className="section-title">
            PREMIUM <span className="text-primary-gold">GROOMING</span>
          </h2>
          <p className="text-primary-gray mt-3 max-w-xl mx-auto">
            A full menu of premium grooming services by Kigali's most trusted barbers.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-primary-dark border border-primary-border p-6 md:p-8 animate-pulse">
                <div className="w-10 h-10 bg-primary-border rounded mb-4" />
                <div className="h-6 bg-primary-border rounded w-3/4 mb-2" />
                <div className="h-4 bg-primary-border rounded w-full mb-1" />
                <div className="h-4 bg-primary-border rounded w-2/3 mb-4" />
                <div className="h-5 bg-primary-border rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
