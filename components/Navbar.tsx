import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-onyx/5">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
            
            {/* Brand */}
            <a href="#" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-orange rounded-none transform group-hover:rotate-45 transition-transform duration-300"></div>
                <span className="font-display font-bold text-2xl tracking-tighter text-onyx">WE'LL FIGUREOUT.</span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex gap-12 items-center">
                {['Expertise', 'Work', 'Protocol'].map((link) => (
                    <a key={link} href={`#${link.toLowerCase()}`} className="font-display font-medium text-sm uppercase tracking-widest text-onyx/60 hover:text-orange transition-colors relative group">
                        {link}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange group-hover:w-full transition-all duration-300"></span>
                    </a>
                ))}
            </div>

            {/* Action */}
            <div className="flex items-center gap-6">
                <a href="#contact" className="hidden md:inline-block px-6 py-2 border border-onyx text-onyx font-display font-bold text-xs uppercase hover:bg-onyx hover:text-white transition-all">
                    Start Project
                </a>
                <button 
                    onClick={() => setIsMenuOpen(true)}
                    className="md:hidden text-onyx"
                >
                    <Menu size={24} />
                </button>
            </div>
        </div>
      </nav>

      {/* Fullscreen Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-onyx text-white flex flex-col p-6"
          >
             <div className="flex justify-between items-center mb-12">
                 <span className="font-display font-bold text-2xl">WE'LL FIGUREOUT.</span>
                 <button onClick={() => setIsMenuOpen(false)} className="text-white hover:text-orange transition-colors">
                    <X size={32} />
                 </button>
            </div>

            <div className="flex flex-col gap-6 justify-center flex-grow items-center">
               {['Expertise', 'Work', 'Protocol', 'Contact'].map((item) => (
                 <a
                   key={item}
                   href={`#${item.toLowerCase()}`}
                   onClick={() => setIsMenuOpen(false)}
                   className="font-display font-bold text-6xl md:text-8xl hover:text-orange hover:italic transition-all"
                 >
                   {item}
                 </a>
               ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};