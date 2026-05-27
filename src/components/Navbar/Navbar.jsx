import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import logo from '../../assets/logo.png';
import { FaCoins } from "react-icons/fa";

const Navbar = ({coin}) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSticky ? 'bg-[#0B0F19]/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-white/10 py-3' : 'bg-transparent py-5'}`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <div className="flex-1">
          <motion.img 
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.8 }}
            src={logo} 
            alt="Cricket Logo" 
            className="w-16 cursor-pointer drop-shadow-[0_0_15px_rgba(204,255,0,0.5)]" 
          />
        </div>
        
        <div className="hidden lg:flex mr-10">
          <ul className="flex gap-8 justify-center items-center font-medium text-gray-300">
            {['Home', 'Live Market', 'My Squad', 'Contact'].map((item) => (
              <li key={item} className="relative group cursor-pointer">
                <span className="hover:text-white transition-colors">{item}</span>
                <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-[#CCFF00] transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-none">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 font-bold border border-[#FFD700]/30 bg-[#FFD700]/10 text-[#FFD700] rounded-full px-5 py-2 cursor-pointer shadow-[0_0_15px_rgba(255,215,0,0.2)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)] transition-all"
          >
            <span>{coin.toLocaleString()} Coins</span>
            <FaCoins className="text-xl animate-pulse drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]" />
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
