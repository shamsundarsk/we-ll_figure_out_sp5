import React from 'react';

const steps = [
    { num: "I", title: "Discovery", desc: "We audit the soul of the event." },
    { num: "II", title: "Blueprint", desc: "Creating the master schematic." },
    { num: "III", title: "Assembly", desc: "Physical construction and tech setup." },
    { num: "IV", title: "Live", desc: "Execution. Zero failure tolerance." },
]

export const Process: React.FC = () => {
  return (
    <section id="protocol" className="py-32 px-6 bg-onyx text-white">
        <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                
                {/* Header */}
                <div className="lg:col-span-1">
                    <h2 className="font-display font-bold text-5xl md:text-6xl mb-8 tracking-tighter">
                        THE<br/><span className="text-orange">PROTOCOL.</span>
                    </h2>
                    <p className="font-body text-white/60 max-w-sm leading-relaxed">
                        Our proprietary methodology ensures that creativity never comes at the cost of stability. A rigorous four-stage framework.
                    </p>
                </div>

                {/* Steps */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-12">
                    {steps.map((s, i) => (
                        <div key={i} className="border-l border-orange/30 pl-8 py-2 relative group hover:border-orange transition-colors">
                            <span className="absolute -left-3 top-0 w-6 h-6 bg-onyx border border-orange flex items-center justify-center text-[10px] text-orange group-hover:bg-orange group-hover:text-white transition-all">
                                +
                            </span>
                            <span className="font-display font-bold text-4xl text-white/20 mb-4 block group-hover:text-white transition-colors">{s.num}</span>
                            <h3 className="font-display font-bold text-2xl mb-2">{s.title}</h3>
                            <p className="font-body text-white/50 text-sm">{s.desc}</p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    </section>
  );
};