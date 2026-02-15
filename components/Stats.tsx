import React from 'react';
import { motion } from 'framer-motion';

const metrics = [
  { label: "Events Engineered", value: "140+" },
  { label: "Global Venues", value: "35" },
  { label: "Attendees Managed", value: "50k" },
  { label: "Failure Rate", value: "0%" },
];

export const Stats: React.FC = () => {
  return (
    <section className="py-24 bg-onyx text-canvas w-full overflow-hidden border-b border-orange/20">
      <div className="max-w-[1600px] mx-auto px-6">
        
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-16 opacity-50">
           <div className="w-2 h-2 bg-orange rounded-full animate-pulse"></div>
           <span className="font-display font-bold uppercase tracking-widest text-sm">System Metrics</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0">
          {metrics.map((m, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative lg:border-l lg:border-white/10 lg:pl-12 flex flex-col"
            >
              <h3 className="font-display font-bold text-6xl md:text-7xl mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
                {m.value}
              </h3>
              <p className="font-body text-sm uppercase tracking-widest text-orange font-bold">
                {m.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};