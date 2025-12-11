import React from 'react';
import { Reveal } from './Reveal';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <div className="w-full md:w-1/2 relative">
             <Reveal>
               <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-red/10 rounded-full z-0"></div>
               <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-black/5 rounded-full z-0"></div>
               <img 
                 src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=75&w=1000&auto=format&fit=crop" 
                 alt="Shinwari Seating Atmosphere" 
                 className="relative z-10 w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                 loading="lazy"
               />
               <div className="absolute bottom-10 -right-6 bg-white p-6 rounded-lg shadow-xl z-20 hidden md:block border-l-4 border-brand-red">
                  <p className="font-serif text-xl font-bold text-brand-black">Since 2018</p>
                  <p className="text-gray-500 text-sm">Serving Authenticity</p>
               </div>
             </Reveal>
          </div>

          <div className="w-full md:w-1/2">
            <Reveal delay={0.2}>
              <h2 className="text-sm font-bold text-brand-red uppercase tracking-widest mb-2">Our Story</h2>
              <h3 className="text-4xl font-serif font-bold text-brand-black mb-6">Experience Authentic Shinwari Hospitality</h3>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                Cafe Qabail brings the rugged, flavorful essence of the North to the heart of Karachi. Located in Gulistan-e-Johar, we are more than just a restaurant; we are a cultural experience.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                We specialize in traditional Shinwari BBQ, where meat is cooked to perfection with minimal spices to let the natural flavors shine. Choose between our comfortable table dining or the traditional floor seating (Dastarkhwan) to enjoy your meal the authentic way.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-brand-black font-medium">
                  <span className="w-2 h-2 bg-brand-red rounded-full mr-3"></span>
                  Outdoor & Indoor Dining
                </li>
                <li className="flex items-center text-brand-black font-medium">
                  <span className="w-2 h-2 bg-brand-red rounded-full mr-3"></span>
                  Traditional Shinwari Seating
                </li>
                <li className="flex items-center text-brand-black font-medium">
                  <span className="w-2 h-2 bg-brand-red rounded-full mr-3"></span>
                  Family Privacy Cabins
                </li>
              </ul>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;