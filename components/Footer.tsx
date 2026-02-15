import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-canvas border-t border-onyx/10 pt-32 pb-12 px-6">
        <div className="max-w-[1600px] mx-auto flex flex-col justify-between min-h-[50vh]">
            
            <div>
                <h2 className="font-display font-bold text-[12vw] leading-[0.8] tracking-tighter text-onyx mb-12">
                    WE'LL FIGUREOUT<span className="text-orange">.</span>
                </h2>
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                    <div className="max-w-md">
                        <p className="font-display font-bold text-xl mb-6">Start the conversation.</p>
                        <a href="mailto:hello@wellfigureout.com" className="text-3xl md:text-5xl font-display font-bold hover:text-orange transition-colors underline decoration-2 underline-offset-8">
                            hello@wellfigureout.com
                        </a>
                    </div>

                    <div className="flex gap-8">
                        <div className="flex flex-col">
                            <span className="font-display text-xs uppercase tracking-widest mb-4 text-onyx/40">Social</span>
                            <a href="#" className="font-display font-bold hover:text-orange">Instagram</a>
                            <a href="#" className="font-display font-bold hover:text-orange">LinkedIn</a>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-display text-xs uppercase tracking-widest mb-4 text-onyx/40">Office</span>
                            <span className="font-body text-sm">1200 Innovation Dr</span>
                            <span className="font-body text-sm">San Francisco, CA</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center border-t border-onyx/10 pt-8 mt-20">
                <span className="font-body text-xs text-onyx/40">© 2024 We'll Figureout. All Rights Reserved.</span>
                <span className="font-display text-xs font-bold uppercase">Architected in SF</span>
            </div>

        </div>
    </footer>
  );
};