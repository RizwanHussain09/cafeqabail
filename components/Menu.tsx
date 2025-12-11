import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';
import { Reveal } from './Reveal';

const categories = ['Starters', 'BBQ', 'Drinks', 'Desserts', 'Specials'] as const;

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('BBQ');

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <Reveal width="100%">
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-widest mb-2">Delicious Offerings</h2>
            <h3 className="text-4xl font-serif font-bold text-brand-black">Our Menu</h3>
          </Reveal>
        </div>

        {/* Category Tabs */}
        <Reveal width="100%" delay={0.2}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-brand-red text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-brand-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1} className="h-full">
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group h-full flex flex-col">
                {item.image && (
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold text-brand-black">{item.name}</h4>
                    <span className="text-brand-red font-bold whitespace-nowrap ml-2">{item.price}</span>
                  </div>
                  {item.popular && (
                     <span className="inline-block bg-yellow-400 text-yellow-900 text-xs px-2 py-0.5 rounded-sm font-bold mb-3 uppercase w-fit">Popular</span>
                  )}
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal width="100%" delay={0.4}>
            <div className="mt-16 text-center">
                <button className="text-brand-red font-bold uppercase tracking-widest border-b-2 border-brand-red pb-1 hover:text-brand-darkRed hover:border-brand-darkRed transition-colors">
                    Download Full Menu PDF
                </button>
            </div>
        </Reveal>

      </div>
    </section>
  );
};

export default Menu;