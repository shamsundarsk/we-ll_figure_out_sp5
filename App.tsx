import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-body antialiased text-onyx bg-canvas selection:bg-orange selection:text-white">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;