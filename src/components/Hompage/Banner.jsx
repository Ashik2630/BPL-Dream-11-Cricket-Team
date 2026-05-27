import React from 'react';
import { motion } from 'framer-motion';
import bannerImg from '../../assets/banner-main.png';

const Banner = () => {
    return (
        <div className='container mx-auto min-h-[70vh] bg-gradient-to-br from-[#0B0F19] via-[#101828] to-[#0B0F19] rounded-3xl mt-24 p-10 relative overflow-hidden shadow-2xl border border-white/5'>
            {/* Decorative background blur elements */}
            <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#CCFF00] opacity-20 rounded-full blur-[120px]"
            ></motion.div>
            <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-600 opacity-20 rounded-full blur-[120px]"
            ></motion.div>
            
            <div className='pt-10 flex flex-col items-center justify-center relative z-10'>
                <motion.img 
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className='mx-auto' 
                    src={bannerImg} 
                    alt="Banner Logo" 
                />
                <div className='text-white text-center mt-12 space-y-6 max-w-4xl'>
                    <motion.h1 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className='text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight font-inter'
                    >
                        Assemble Your Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-[#00FF87] drop-shadow-[0_0_10px_rgba(204,255,0,0.8)]">Dream 11</span> Cricket Team
                    </motion.h1>
                    <motion.h3 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className='text-xl md:text-2xl text-gray-400 font-medium tracking-wide'
                    >
                        Beyond Boundaries, Beyond Limits
                    </motion.h3>
                    <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        className='pt-8'
                    >
                        <motion.button 
                            whileHover={{ scale: 1.08, boxShadow: "0px 0px 30px rgba(204, 255, 0, 0.6)" }}
                            whileTap={{ scale: 0.95 }}
                            className='bg-gradient-to-r from-[#CCFF00] to-[#A3CC00] text-black px-10 py-5 rounded-full font-bold text-xl shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-all'
                        >
                            Claim Free Credit
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Banner;