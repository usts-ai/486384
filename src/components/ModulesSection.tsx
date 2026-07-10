import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { modules } from '../data/mockData';

const ModulesSection: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="modules" className="py-24 bg-[#0a1628] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#007BFF]/5 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#40E0D0] text-sm font-semibold tracking-wider uppercase">Solution</span>
          <h2 id="solution" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Trois modules, une plateforme
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Back-Office, terrain et dépôt réunis dans une architecture unifiée,
            conçue pour la logistique inverse et l&apos;inventaire professionnel.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {modules.map((mod, i) => (
            <motion.button
              key={mod.id}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                active === i
                  ? 'text-[#002D62] bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] shadow-lg'
                  : 'text-white/60 bg-white/5 border border-white/10 hover:border-white/30'
              }`}
            >
              {mod.title}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-8 items-center"
          >
            <div className="relative group overflow-hidden rounded-2xl">
              <motion.img
                src={modules[active].image}
                alt={modules[active].title}
                className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
              <div
                className="absolute inset-0 opacity-40"
                style={{ background: `linear-gradient(135deg, ${modules[active].color}88, transparent)` }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white mb-2"
                  style={{ backgroundColor: modules[active].color }}
                >
                  Module {active + 1}/3
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {modules[active].title}
              </h3>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                {modules[active].description}
              </p>
              <div className="space-y-4">
                {modules[active].features.map((feat, i) => (
                  <motion.div
                    key={feat}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors group"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${modules[active].color}22` }}
                    >
                      <svg className="w-5 h-5" style={{ color: modules[active].color }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white/80 group-hover:text-white transition-colors">{feat}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ModulesSection;
