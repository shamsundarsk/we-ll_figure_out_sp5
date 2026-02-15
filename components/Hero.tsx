import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, ShieldCheck, Trophy } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-28 pb-6 px-4 md:px-6 bg-canvas flex flex-col">
      
      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 w-full max-w-[1800px] mx-auto flex-grow h-full min-h-[800px]">
        
        {/* Block 1: Main Headline (Top Left) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-8 md:row-span-4 bg-paper rounded-[2rem] p-8 md:p-16 flex flex-col justify-between shadow-sm relative overflow-hidden group"
        >
           {/* Decorative Background Blur */}
           <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-orange/5 rounded-full blur-3xl -z-10 group-hover:bg-orange/10 transition-colors duration-500"></div>

           <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 border border-onyx/10 rounded-full px-3 py-1 bg-canvas/50 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-orange animate-pulse"></span>
                <span className="font-display font-bold text-xs uppercase tracking-widest text-onyx/60">Season 2025 Open</span>
              </div>
              <Globe className="text-onyx/20" size={32} />
           </div>

           <div>
              <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter text-onyx mb-6">
                STAGES FOR<br />
                <span className="text-orange">GENIUS.</span>
              </h1>
              <p className="font-body text-lg text-onyx/60 max-w-lg leading-relaxed">
                We engineer the invisible architecture of elite academic competitions. 
                Where rigorous protocol meets avant-garde experience design.
              </p>
           </div>
        </motion.div>

        {/* Block 2: Hero Visual (Right Vertical Pillar) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-4 md:row-span-6 rounded-[2rem] overflow-hidden relative shadow-sm h-[500px] md:h-auto"
        >
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" 
            alt="Main Hall" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent"></div>
          
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <div className="flex items-center gap-2 mb-2">
                <ShieldCheck size={18} className="text-orange" />
                <span className="font-display font-bold text-xs uppercase tracking-widest">Certified Secure</span>
            </div>
            <p className="font-display font-bold text-2xl leading-tight">
              Hosting the International Debate Championship '24
            </p>
          </div>
        </motion.div>

        {/* Block 3: Metrics / Social Proof (Bottom Left) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="md:col-span-4 md:row-span-2 bg-onyx rounded-[2rem] p-8 flex flex-col justify-center text-canvas shadow-sm relative overflow-hidden"
        >
            <div className="relative z-10">
                <div className="flex items-end gap-4 mb-2">
                    <span className="font-display font-bold text-5xl text-white">140+</span>
                    <Trophy className="text-orange mb-3" size={24} />
                </div>
                <p className="font-body text-sm text-white/60 leading-relaxed max-w-[200px]">
                    Major symposiums and hackathons executed without failure.
                </p>
            </div>
            {/* Abstract geometric decoration */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border-8 border-white/5 rounded-full"></div>
        </motion.div>

        {/* Block 4: CTA (Bottom Middle) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="md:col-span-4 md:row-span-2 bg-orange rounded-[2rem] p-8 flex flex-col justify-between group cursor-pointer hover:bg-orange/90 transition-colors shadow-sm"
        >
            <div className="flex justify-between items-start">
                <span className="font-display font-bold text-white/80 text-sm uppercase tracking-widest">Initiate</span>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <ArrowRight className="text-orange" size={20} />
                </div>
            </div>
            
            <div>
                <span className="font-display font-bold text-3xl text-white block mb-1">Start Project</span>
                <span className="font-body text-white/70 text-sm">Secure your 2025 production slot.</span>
            </div>
        </motion.div>

      </div>

    </section>
  );
};