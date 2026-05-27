import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        setIsSubmitting(false);
        alert("Message sent successfully!");
    }, 2000);
  };

  return (
    <section className='container mx-auto py-24 px-5 relative z-10'>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className='bg-gradient-to-br from-[#0B0F19] via-[#101828] to-[#0B0F19] p-10 lg:p-16 rounded-[2rem] shadow-2xl relative overflow-hidden border border-white/5'
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#CCFF00] opacity-10 rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600 opacity-10 rounded-full blur-[100px] transform -translate-x-1/3 translate-y-1/3"></div>

        <div className='flex flex-col lg:flex-row gap-16 items-center relative z-10'>
          <div className='flex-1 text-white space-y-8'>
            <h2 className='text-4xl lg:text-6xl font-bold leading-tight font-inter'>
              Drop a Message to the <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-[#00FF87] drop-shadow-[0_0_10px_rgba(204,255,0,0.6)]'>Creator</span>
            </h2>
            <p className='text-gray-400 text-lg leading-relaxed'>
              Interested in my work? Looking for a Frontend Developer who crafts premium, responsive, and highly animated web experiences? Let's connect!
            </p>
            <div className='space-y-6 pt-4'>
              <div className='flex items-center gap-5 text-gray-300'>
                <div className='w-14 h-14 rounded-full bg-black/40 border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(204,255,0,0.15)]'>
                  <FaEnvelope className="text-2xl text-[#CCFF00]" />
                </div>
                <div>
                  <h4 className='font-semibold text-white tracking-wide mb-1'>Direct Email</h4>
                  <p className='text-gray-400'>developer@example.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className='flex-1 w-full'>
            <form onSubmit={handleSubmit} className='bg-[#111827]/80 backdrop-blur-xl p-8 lg:p-10 rounded-3xl border border-white/10 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative group'>
              <div className="absolute inset-0 bg-gradient-to-b from-[#CCFF00]/5 to-transparent rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative">
                <input type="text" id="name" placeholder=" " className="peer w-full bg-black/30 border border-white/10 text-white px-5 py-4 rounded-xl focus:outline-none focus:border-[#CCFF00]/50 focus:bg-black/50 transition-all placeholder-transparent" required />
                <label htmlFor="name" className="absolute left-5 -top-2.5 bg-[#111827] px-1 text-sm text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-[#CCFF00] transition-all cursor-text">Your Name</label>
              </div>
              
              <div className="relative">
                <input type="email" id="email" placeholder=" " className="peer w-full bg-black/30 border border-white/10 text-white px-5 py-4 rounded-xl focus:outline-none focus:border-[#CCFF00]/50 focus:bg-black/50 transition-all placeholder-transparent" required />
                <label htmlFor="email" className="absolute left-5 -top-2.5 bg-[#111827] px-1 text-sm text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-[#CCFF00] transition-all cursor-text">Email Address</label>
              </div>
              
              <div className="relative">
                <textarea id="message" rows="4" placeholder=" " className="peer w-full bg-black/30 border border-white/10 text-white px-5 py-4 rounded-xl focus:outline-none focus:border-[#CCFF00]/50 focus:bg-black/50 transition-all resize-none placeholder-transparent" required></textarea>
                <label htmlFor="message" className="absolute left-5 -top-2.5 bg-[#111827] px-1 text-sm text-gray-400 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-4 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-[#CCFF00] transition-all cursor-text">Message</label>
              </div>
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#CCFF00] to-[#A3CC00] hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] text-black font-bold text-lg py-4 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden"
              >
                {isSubmitting ? (
                    <span className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                ) : (
                    <>Send Message <FaPaperPlane className="text-sm" /></>
                )}
              </motion.button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
