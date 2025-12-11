import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Reveal } from './Reveal';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-brand-black text-white">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-widest mb-2">Guest Love</h2>
            <h3 className="text-4xl font-serif font-bold text-white">What People Say</h3>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review, index) => (
                <Reveal key={review.id} delay={index * 0.2}>
                    <div className="bg-neutral-800 p-8 rounded-xl border border-neutral-700 relative h-full">
                         <div className="text-brand-red text-4xl font-serif absolute top-4 right-6 opacity-30">"</div>
                         <div className="flex mb-4">
                             {[...Array(5)].map((_, i) => (
                                 <svg 
                                    key={i} 
                                    className={`w-5 h-5 ${i < review.rating ? 'text-yellow-500' : 'text-gray-600'}`} 
                                    fill="currentColor" 
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                             ))}
                         </div>
                         <p className="text-gray-300 italic mb-6">"{review.text}"</p>
                         <div className="flex justify-between items-end">
                             <span className="font-bold text-white block">{review.name}</span>
                             <span className="text-xs text-gray-500 uppercase tracking-wide">via {review.source}</span>
                         </div>
                    </div>
                </Reveal>
            ))}
        </div>
       </div>
    </section>
  );
};

export default Reviews;
