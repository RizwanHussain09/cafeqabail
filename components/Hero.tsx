import React from 'react';
import { CAFE_DETAILS } from '../constants';
import { Reveal } from './Reveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=75&w=1600&auto=format&fit=crop" 
          alt="Cafe Interior" 
          className="w-full h-full object-cover transform scale-105 animate-slow-zoom"
          loading="eager"
          // @ts-ignore
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <Reveal width="100%">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Taste the Tradition at <br />
            <span className="text-brand-red">Cafe Qabail</span>
          </h1>
        </Reveal>
        
        <Reveal width="100%" delay={0.2}>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light">
            {CAFE_DETAILS.tagline}
          </p>
        </Reveal>
        
        <Reveal width="100%" delay={0.4}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#menu" 
              className="px-8 py-4 bg-brand-red text-white font-bold rounded-full text-lg hover:bg-brand-darkRed transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-2xl"
            >
              View Menu
            </a>
            <a 
              href="#reservations" 
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full text-lg hover:bg-white hover:text-brand-black transition-all transform hover:-translate-y-1"
            >
              Book a Table
            </a>
          </div>
        </Reveal>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;