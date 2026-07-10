import React from 'react';
import { motion } from 'framer-motion';

const socialLinks = [
  { name: 'LinkedIn', href: '#' },
  { name: 'Twitter', href: '#' },
  { name: 'YouTube', href: '#' },
];

const footerLinks = [
  {
    title: 'Produit',
    links: ['Back-Office', 'App Terrain', 'Module Dépôt', 'Synchronisation'],
  },
  {
    title: 'Ressources',
    links: ['Documentation', 'API', 'Support', 'Formation'],
  },
  {
    title: 'Entreprise',
    links: ['À propos', 'Carrière', 'Partenaires', 'Contact'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a1628] border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#40E0D0]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] flex items-center justify-center">
                <svg className="w-5 h-5 text-[#002D62]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <span className="text-white font-bold text-xl">Inventis</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-sm">
              Solution de gestion d&apos;inventaire terrain et logistique inverse.
              Conçu pour les équipes mobiles, optimisé pour la fiabilité.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#40E0D0] hover:border-[#40E0D0]/50 transition-colors"
                  aria-label={social.name}
                >
                  <span className="text-xs font-bold">{social.name[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-semibold mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="/"
                      whileHover={{ x: 4, color: '#40E0D0' }}
                      className="text-white/40 text-sm hover:text-[#40E0D0] transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            2026 Inventis. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-6">
            {['Mentions légales', 'Politique de confidentialité', 'CGU'].map((item) => (
              <motion.a
                key={item}
                href="/"
                whileHover={{ color: '#40E0D0' }}
                className="text-white/30 text-sm hover:text-[#40E0D0] transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
