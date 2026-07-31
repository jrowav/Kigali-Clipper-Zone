import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { testimonialsAPI } from '../services/api';
import { BsStarFill, BsStar, BsQuote } from 'react-icons/bs';

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? 'text-primary-gold' : 'text-primary-border'}>
          {star <= rating ? <BsStarFill size={14} /> : <BsStar size={14} />}
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await testimonialsAPI.getAll();
        setTestimonials(res.data.data);
      } catch (err) {
        console.error('Failed to load testimonials');
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  return (
    <section id="testimonials" className="section-padding bg-primary-black">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="section-subtitle">TESTIMONIALS</p>
          <h2 className="section-title">
            WHAT OUR <span className="text-primary-gold">CLIENTS SAY</span>
          </h2>
          <p className="text-primary-gray mt-3 max-w-xl mx-auto">
            Hear from our satisfied customers about their experience.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-primary-dark border border-primary-border p-6 animate-pulse">
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className="w-3.5 h-3.5 bg-primary-border rounded" />
                  ))}
                </div>
                <div className="h-4 bg-primary-border rounded w-full mb-2" />
                <div className="h-4 bg-primary-border rounded w-3/4 mb-4" />
                <div className="h-4 bg-primary-border rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : testimonials.length === 0 ? (
          <p className="text-center text-primary-gray">No testimonials available yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-30px' }}
                variants={cardVariants}
                className="bg-primary-dark border border-primary-border p-6 md:p-8 card-hover relative"
              >
                <div className="text-primary-gold/10 text-5xl absolute top-4 right-4">
                  <BsQuote />
                </div>
                <StarRating rating={testimonial.rating} />
                <p className="text-primary-gray text-sm leading-relaxed mt-4 mb-4 relative z-10">
                  "{testimonial.review}"
                </p>
                <p className="font-display text-primary-white text-base font-semibold">
                  {testimonial.customer_name}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
