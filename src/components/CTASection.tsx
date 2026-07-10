import React from 'react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF] via-[#002D62] to-[#7B1FA2]" />
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=1920&q=80"
          alt="Terminal professionnel"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Prêt à révolutionner votre inventaire terrain ?
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Importez votre référentiel complet en amont, déployez sur vos PDA
            et laissez la synchronisation automatique faire le reste.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.span
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(146,254,157,0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 text-[#002D62] font-bold bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full shadow-2xl cursor-pointer"
            >
              Demander une démonstration
            </motion.span>
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 text-white font-medium border-2 border-white/30 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              Télécharger la brochure
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
