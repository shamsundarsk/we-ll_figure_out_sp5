import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Box, Cpu, Mic } from 'lucide-react';

const services = [
  {
    icon: <PenTool size={40} />,
    title: "Curatorial Design",
    desc: "We don't just plan; we curate. Every visual touchpoint is designed to reinforce your academic thesis."
  },
  {
    icon: <Box size={40} />,
    title: "Spatial Planning",
    desc: "Architectural flow analysis. We design how people move, interact, and engage within the venue."
  },
  {
    icon: <Cpu size={40} />,
    title: "Tech Infrastructure",
    desc: "High-density wifi arrays, live-streaming backbones, and real-time competition scoring engines."
  },
  {
    icon: <Mic size={40} />,
    title: "Speaker Protocol",
    desc: "White-glove management for Nobel laureates, industry titans, and keynote dignitaries."
  }
];

export const Services: React.FC = () => {
  return (
    <section id="expertise" className="py-32 px-6 bg-paper">
        <div className="max-w-[1600px] mx-auto">
            
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 pb-8 border-b border-onyx/10">
                <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter">
                    THE<br/>TOOLKIT.
                </h2>
                <div className="max-w-md text-right mt-8 md:mt-0">
                    <p className="font-body text-lg text-onyx/70">
                        Our capabilities bridge the gap between creative agency and logistics firm.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-onyx/10 border border-onyx/10">
                {services.map((s, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ backgroundColor: '#FF4F00', color: '#FFFFFF' }}
                        className="bg-paper p-12 h-full flex flex-col justify-between group transition-colors duration-300 min-h-[400px]"
                    >
                        <div className="flex justify-between items-start">
                            <div className="text-orange group-hover:text-white transition-colors">
                                {s.icon}
                            </div>
                            <span className="font-display font-bold text-xl opacity-20 group-hover:opacity-100 transition-opacity">0{i+1}</span>
                        </div>

                        <div>
                            <h3 className="font-display font-bold text-2xl mb-4 group-hover:translate-x-2 transition-transform duration-300">{s.title}</h3>
                            <p className="font-body text-sm leading-relaxed opacity-70 group-hover:opacity-100">
                                {s.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};