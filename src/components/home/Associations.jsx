import { motion } from 'framer-motion';

const logos = [
  { src: '/logos/53402-removebg-preview-150x150.png', whiteBg: true },
  { src: '/logos/53403-removebg-preview-300x300.png', whiteBg: true },
  { src: '/logos/New-Project-2-150x150.png' },
  { src: '/logos/New-Project-8.png' },
  { src: '/logos/WhatsApp_Image_2026-12-08_at_11.35.28_AM.jpeg' },
  { src: '/logos/WhatsApp_Image_2026-12-08_at_11.35.26_AM.jpeg' },
  { src: '/logos/irobo-logo.jpg-300x267.jpeg' }
];

export default function Associations() {
  return (
    <section className="py-16 bg-surface/30 border-y border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Our Associations & Certifications
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            RAGECAPZ is an ISO 9001 Certified company, proud to be associated with leading tech organizations and certification bodies.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-32 h-32 md:w-40 md:h-40 bg-white/5 rounded-2xl flex items-center justify-center p-4 hover:bg-white/10 transition-colors"
            >
              <img loading="lazy" 
                src={logo.src} 
                alt={`Association Logo ${index + 1}`} 
                className={`max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-110 ${logo.whiteBg ? 'bg-white' : ''}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
