import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BsX, BsChevronLeft, BsChevronRight } from 'react-icons/bs';

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80', alt: 'Classic Haircut', category: 'Haircut' },
  { id: 2, src: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&q=80', alt: 'Fade Haircut', category: 'Haircut' },
  { id: 3, src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665333?w=600&q=80', alt: 'Beard Trim', category: 'Grooming' },
  { id: 4, src: 'https://images.unsplash.com/photo-1567894340315-735d7c361db7?w=600&q=80', alt: 'Hair Styling', category: 'Styling' },
  { id: 5, src: 'https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=600&q=80', alt: 'Hair Coloring', category: 'Coloring' },
  { id: 6, src: 'https://images.unsplash.com/photo-1593702288056-79a2c9f55a56?w=600&q=80', alt: 'Kids Haircut', category: 'Kids' },
  { id: 7, src: 'https://images.unsplash.com/photo-1596727147701-33ab59ea5f35?w=600&q=80', alt: 'Barber Tools', category: 'Grooming' },
  { id: 8, src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80', alt: 'Barbershop Interior', category: 'Interior' },
];

const categories = ['All', 'Haircut', 'Grooming', 'Styling', 'Coloring', 'Kids', 'Interior'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = () => {
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const goPrev = () => {
    setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section id="gallery" className="section-padding bg-primary-black">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="section-subtitle">OUR WORK</p>
          <h2 className="section-title">
            PHOTO <span className="text-primary-gold">GALLERY</span>
          </h2>
          <p className="text-primary-gray mt-3 max-w-xl mx-auto">
            A showcase of our finest work and barbershop atmosphere.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-[2px] border transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary-gold text-primary-black border-primary-gold'
                  : 'bg-transparent text-primary-gray border-primary-border hover:border-primary-gold hover:text-primary-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((image, index) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer overflow-hidden aspect-square"
              onClick={() => openLightbox(galleryImages.indexOf(image))}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-primary-white text-sm font-semibold uppercase tracking-[2px]">
                  {image.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-primary-gold z-10"
            >
              <BsX size={36} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 text-white hover:text-primary-gold z-10"
            >
              <BsChevronLeft size={28} />
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="max-w-[90vw] max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 text-white hover:text-primary-gold z-10"
            >
              <BsChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
