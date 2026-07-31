import { motion } from 'framer-motion';
import { GiBeard, GiScissors, GiShinyApple, GiArmorUpgrade, GiMoneyStack, GiNightSleep } from 'react-icons/gi';
import { BsClock } from 'react-icons/bs';

const features = [
  { icon: GiBeard, title: 'Experienced Barbers', description: 'Skilled professionals with years of craft and precision.' },
  { icon: GiScissors, title: 'Modern Equipment', description: 'Top-of-the-line tools and equipment for the perfect cut.' },
  { icon: GiShinyApple, title: 'Premium Products', description: 'Only the best grooming products for your hair and skin.' },
  { icon: GiArmorUpgrade, title: 'Comfortable Environment', description: 'Relax in our modern, clean, and welcoming space.' },
  { icon: GiMoneyStack, title: 'Affordable Prices', description: 'Premium quality grooming at competitive prices.' },
  { icon: BsClock, title: 'Open Until 11 PM', description: 'Convenient hours. Open daily from 7 AM to 11 PM.' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-primary-dark">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="section-subtitle">WHY CHOOSE US</p>
          <h2 className="section-title">
            THE <span className="text-primary-gold">KCZ</span> DIFFERENCE
          </h2>
          <p className="text-primary-gray mt-3 max-w-xl mx-auto">
            What sets Kigali Clipper Zone apart from the rest.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-primary-black border border-primary-border p-6 md:p-8 card-hover group"
              >
                <div className="text-primary-gold text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon />
                </div>
                <h3 className="font-display text-lg md:text-xl text-primary-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-primary-gray text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
