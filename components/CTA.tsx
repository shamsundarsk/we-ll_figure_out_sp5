import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-orange relative overflow-hidden flex items-center justify-center">
        
        {/* Background Noise/Texture Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="font-display font-bold text-5xl md:text-8xl text-white mb-8 tracking-tighter leading-none"
            >
                ARCHITECT THE<br/>IMPOSSIBLE.
            </motion.h2>

            <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-body text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12"
            >
                We are currently accepting briefs for the 2025 Academic Season. 
                Secure your production slot before the calendar locks.
            </motion.p>

            <motion.a 
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-4 bg-onyx text-white px-10 py-5 font-display font-bold uppercase text-lg hover:bg-white hover:text-orange transition-colors duration-300 shadow-2xl"
            >
                Initiate Protocol
                <ArrowRight size={24} />
            </motion.a>
        </div>
    </section>
  );
};