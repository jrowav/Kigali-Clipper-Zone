import { motion } from 'framer-motion';

export default function Map() {
  return (
    <section className="w-full h-[300px] md:h-[400px] relative">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="w-full h-full"
      >
        <iframe
          title="Kigali Clipper Zone Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.475!2d30.062!3d-1.944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKigali!5e0!3m2!1sen!2srw!4v1"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.div>
    </section>
  );
}
