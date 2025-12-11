import React, { useState } from 'react';
import { CAFE_DETAILS } from '../constants';
import { Reveal } from './Reveal';

const ContactReservation: React.FC = () => {
  // Basic controlled form state
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        // Reset after 3 seconds
        setTimeout(() => setSubmitStatus('idle'), 3000);
    }, 1500);
  };

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <section className="bg-brand-gray py-20" id="reservations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info & Map */}
            <div id="contact">
                <Reveal>
                  <h2 className="text-sm font-bold text-brand-red uppercase tracking-widest mb-2">Visit Us</h2>
                  <h3 className="text-4xl font-serif font-bold text-brand-black mb-8">Location & Contact</h3>
                </Reveal>
                
                <Reveal delay={0.2}>
                  <div className="space-y-6 mb-8">
                      <div className="flex items-start">
                          <svg className="w-6 h-6 text-brand-red mt-1 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <div>
                              <h4 className="font-bold text-brand-black">Address</h4>
                              <p className="text-gray-600">{CAFE_DETAILS.address}</p>
                              <a href="#" onClick={handleLinkClick} className="text-brand-red text-sm font-semibold hover:underline mt-1 inline-block">Get Directions</a>
                          </div>
                      </div>

                      <div className="flex items-start">
                           <svg className="w-6 h-6 text-brand-red mt-1 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <div>
                              <h4 className="font-bold text-brand-black">Contact</h4>
                              <p className="text-gray-600">{CAFE_DETAILS.phone}</p>
                              <p className="text-gray-600">{CAFE_DETAILS.email}</p>
                          </div>
                      </div>

                      <div className="flex items-start">
                           <svg className="w-6 h-6 text-brand-red mt-1 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                              <h4 className="font-bold text-brand-black">Hours</h4>
                              <p className="text-gray-600">{CAFE_DETAILS.hours}</p>
                          </div>
                      </div>
                  </div>
                </Reveal>

                {/* Delivery Info Box */}
                <Reveal delay={0.3}>
                  <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-brand-red">
                      <h4 className="font-bold text-brand-black text-lg mb-2">Home Delivery Available</h4>
                      <p className="text-gray-600 mb-4">We deliver hot and fresh BBQ to Gulistan-e-Johar and surrounding areas.</p>
                      <a href={CAFE_DETAILS.whatsapp} onClick={handleLinkClick} className="inline-flex items-center text-green-600 font-bold hover:text-green-700">
                          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                          Order via WhatsApp
                      </a>
                  </div>
                </Reveal>

                {/* Map Embed */}
                <Reveal delay={0.4}>
                  <div className="mt-8 h-64 rounded-lg overflow-hidden shadow-md">
                       <iframe 
                          title="Cafe Location"
                          src={CAFE_DETAILS.mapUrl} 
                          width="100%" 
                          height="100%" 
                          frameBorder="0" 
                          style={{border:0}} 
                          allowFullScreen 
                          loading="lazy">
                      </iframe>
                  </div>
                </Reveal>

            </div>

            {/* Reservation Form */}
            <Reveal delay={0.2} className="h-full">
              <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl relative overflow-hidden h-full">
                  {submitStatus === 'success' && (
                      <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center z-20 animate-fade-in">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                              </svg>
                          </div>
                          <h3 className="text-2xl font-bold text-brand-black mb-2">Reservation Sent!</h3>
                          <p className="text-gray-600 text-center">We will confirm your table via phone shortly.</p>
                      </div>
                  )}

                  <h2 className="text-sm font-bold text-brand-red uppercase tracking-widest mb-2">Book a Table</h2>
                  <h3 className="text-3xl font-serif font-bold text-brand-black mb-6">Reservation</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                          <input 
                              type="text" 
                              id="name" 
                              name="name" 
                              required
                              value={formData.name}
                              onChange={handleChange}
                              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                              placeholder="Your name"
                          />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                               <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                               <input 
                                  type="date" 
                                  id="date" 
                                  name="date" 
                                  required
                                  value={formData.date}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                              />
                          </div>
                          <div>
                               <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                               <input 
                                  type="time" 
                                  id="time" 
                                  name="time" 
                                  required
                                  value={formData.time}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                              />
                          </div>
                      </div>

                      <div>
                          <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                          <select 
                              id="guests" 
                              name="guests" 
                              value={formData.guests}
                              onChange={handleChange}
                              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all"
                          >
                              {[1, 2, 3, 4, 5, 6, 7, 8, '8+'].map(num => (
                                  <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                              ))}
                          </select>
                      </div>

                      <button 
                          type="submit" 
                          disabled={isSubmitting}
                          className="w-full bg-brand-red text-white font-bold py-4 rounded-lg hover:bg-brand-darkRed transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                          {isSubmitting ? 'Sending Request...' : 'Confirm Booking'}
                      </button>
                      
                      <p className="text-xs text-center text-gray-500 mt-4">
                          For immediate bookings or larger groups, please call us directly.
                      </p>
                  </form>
              </div>
            </Reveal>

        </div>
      </div>
    </section>
  );
};

export default ContactReservation;