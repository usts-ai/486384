import React from 'react';
import { motion } from 'framer-motion';
import { chartData, recentActivity, techSpecs } from '../data/mockData';

const statusColors: Record<string, string> = {
  success: '#4CAF50',
  info: '#007BFF',
  warning: '#FF6600',
};

const DashboardPreview: React.FC = () => {
  const maxValue = Math.max(...chartData.map((d) => d.value));

  return (
    <section id="dashboard" className="py-24 bg-[#002D62] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#007BFF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#40E0D0]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#40E0D0] text-sm font-semibold tracking-wider uppercase">Administration</span>
          <h2 id="fonctionnalites" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Tableau de bord en temps réel
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Supervisez vos équipes, auditez les actions et pilotez la logistique inverse
            depuis une interface centralisee.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-[#0a1f3d] rounded-2xl border border-white/10 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-semibold">Taux de complétion inventaire</h3>
              <span className="text-[#92FE9D] text-sm font-medium">+12% ce mois</span>
            </div>
            <div className="flex items-end gap-3 sm:gap-4 h-48 sm:h-56">
              {chartData.map((d, i) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(d.value / maxValue) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#007BFF] to-[#40E0D0] relative group cursor-pointer"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-[#002D62] text-xs font-bold px-2 py-1 rounded shadow-lg">
                      {d.value}%
                    </div>
                  </motion.div>
                  <span className="text-white/40 text-xs">{d.month}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#0a1f3d] rounded-2xl border border-white/10 p-6 shadow-2xl"
          >
            <h3 className="text-white font-semibold mb-4">Activité récente</h3>
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <motion.div
                  key={item.site}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
                >
                  <div
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: statusColors[item.status] }}
                  />
                  <div className="min-w-0">
                    <div className="text-white text-sm font-medium truncate">{item.site}</div>
                    <div className="text-white/50 text-xs">{item.action}</div>
                    <div className="text-white/30 text-xs mt-1">{item.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {techSpecs.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, borderColor: 'rgba(64,224,208,0.4)' }}
              className="bg-[#0a1f3d] rounded-2xl border border-white/10 p-6 text-center transition-all duration-300"
            >
              <div className="text-[#40E0D0] text-2xl font-bold mb-1">{spec.value}</div>
              <div className="text-white/40 text-sm">{spec.label}</div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-[#0a1f3d] rounded-2xl border border-white/10 p-6 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <h3 className="text-white font-semibold">Carte des sites actifs</h3>
              <div className="flex gap-4 text-xs">
                <span className="flex items-center gap-1 text-white/50">
                  <span className="w-2 h-2 rounded-full bg-[#92FE9D]" /> Synchronisé
                </span>
                <span className="flex items-center gap-1 text-white/50">
                  <span className="w-2 h-2 rounded-full bg-[#FF6600]" /> Hors ligne
                </span>
              </div>
            </div>
            <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                alt="Carte des sites"
                className="w-full h-full object-cover opacity-40"
              />
              {[
                { top: '25%', left: '30%', status: 'sync' },
                { top: '45%', left: '55%', status: 'offline' },
                { top: '60%', left: '20%', status: 'sync' },
                { top: '35%', left: '75%', status: 'sync' },
                { top: '70%', left: '65%', status: 'offline' },
              ].map((dot, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="absolute"
                  style={{ top: dot.top, left: dot.left }}
                >
                  <span
                    className={`block w-3 h-3 rounded-full ${
                      dot.status === 'sync' ? 'bg-[#92FE9D]' : 'bg-[#FF6600]'
                    }`}
                  />
                  <span
                    className={`absolute inset-0 rounded-full animate-ping ${
                      dot.status === 'sync' ? 'bg-[#92FE9D]/40' : 'bg-[#FF6600]/40'
                    }`}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
