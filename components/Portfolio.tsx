import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    client: "Stanford University",
    project: "Bio-Futures Symposium",
    year: "2024",
    img: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2070&auto=format&fit=crop"
  },
  {
    client: "CERN",
    project: "Particle Innovation Lab",
    year: "2023",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
  },
  {
    client: "MIT Media Lab",
    project: "Robot/Human Interface",
    year: "2024",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
  }
];

export const Portfolio: React.FC = () => {
  return (
    <section id="work" className="py-32 px-6 bg-canvas">
        <div className="max-w-[1600px] mx-auto">
            <div className="mb-16">
                 <span className="font-display font-bold text-orange uppercase tracking-widest text-sm mb-4 block">Selected Archive</span>
                 <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter">CASE FILES.</h2>
            </div>

            <div className="flex flex-col">
                {projects.map((p, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="group border-t border-onyx/10 py-12 hover:bg-white transition-colors duration-300"
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-0 px-4">
                            
                            {/* Project Info */}
                            <div className="md:w-1/3">
                                <span className="font-display font-bold text-xl md:text-3xl block mb-2 group-hover:text-orange transition-colors">{p.project}</span>
                                <span className="font-body text-onyx/50">{p.client}</span>
                            </div>

                            {/* Image Reveal on Hover (conceptually) - Here just a static elegant thumbnail */}
                            <div className="md:w-1/3 overflow-hidden h-48 md:h-32 w-full md:w-64 rounded-none relative">
                                <img 
                                    src={p.img} 
                                    alt={p.project} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" 
                                />
                            </div>

                            {/* Year & Action */}
                            <div className="md:w-1/3 flex justify-between md:justify-end items-center gap-12">
                                <span className="font-display text-lg">{p.year}</span>
                                <div className="w-12 h-12 rounded-full border border-onyx/20 flex items-center justify-center group-hover:bg-orange group-hover:border-orange group-hover:text-white transition-all">
                                    <ArrowUpRight size={20} />
                                </div>
                            </div>

                        </div>
                    </motion.div>
                ))}
                <div className="border-t border-onyx/10"></div>
            </div>
            
            <div className="mt-16 text-center">
                <a href="#" className="inline-block border-b-2 border-orange pb-1 font-display font-bold text-xl hover:text-orange transition-colors">
                    View Complete Index {'->'} 
                </a>
            </div>
        </div>
    </section>
  );
};