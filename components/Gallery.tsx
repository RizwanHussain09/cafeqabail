import React from 'react';
import { Reveal } from './Reveal';

const Gallery: React.FC = () => {
  const images = [
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop', // Food - Biryani/Rice
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop', // Interior
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop', // Food - BBQ/Meat
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop', // Dark Interior
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=600&auto=format&fit=crop', // BBQ
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop', // Drink
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-widest mb-2">Visuals</h2>
            <h3 className="text-4xl font-serif font-bold text-brand-black">Gallery</h3>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((src, index) => (
                <Reveal key={index} delay={index * 0.1} className={`${index % 3 === 0 ? 'row-span-2' : 'row-span-1'} h-full`}>
                    <div className="relative group overflow-hidden rounded-lg h-full min-h-[200px]">
                        <img 
                            src={src} 
                            alt={`Gallery ${index}`} 
                            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="text-white font-serif italic text-lg">Cafe Qabail Moments</span>
                        </div>
                    </div>
                </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;