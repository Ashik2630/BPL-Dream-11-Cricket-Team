import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaFlag, FaUser, FaBolt } from "react-icons/fa";
import { toast } from "react-toastify";

const PlayerCard = ({ player, coin, setCoin, selectedPlayer, setSelectedPlayer, index }) => {
  const { name, country, role, rating, battingStyle, price, image } = player;
  
  const [isSelected, setIsSelected] = useState(false);

  const handleChoosePlayer = () => {
    if (selectedPlayer.length >= 11) {
        toast.error("Your squad is full (11 players max)");
        return;
    }
    if (selectedPlayer.find(p => p.id === player.id)) {
        toast.warning(`${name} is already in your squad`);
        return;
    }
    
    let newCoin = coin - player.price;
    if(newCoin >= 0 ){
        setCoin(newCoin);
    }
    else{
        toast.error("Not enough coins to purchase this player");
        return;
    }

    toast.success(`${player.name} added to your squad!`);
    setIsSelected(true);
    setSelectedPlayer([...selectedPlayer, player]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -10 }}
      className="bg-[#111827] rounded-3xl overflow-hidden border border-white/5 shadow-lg hover:shadow-[0_15px_40px_rgba(204,255,0,0.15)] hover:border-[#CCFF00]/40 transition-all duration-300 group"
    >
      <div className="h-64 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity"></div>
        <img className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-700" src={image} alt={name} />
        
        <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
            <FaBolt className="text-[#CCFF00]" />
            <span className="text-white font-bold">{rating}</span>
        </div>
      </div>
      
      <div className="p-6 relative z-20 -mt-6 bg-[#111827] rounded-t-3xl">
        <h2 className="text-2xl font-bold text-white mb-2 font-inter tracking-tight flex items-center gap-2">
          {name}
        </h2>
        
        <div className="flex justify-between items-center text-gray-400 mb-5">
          <div className="flex gap-2 items-center bg-white/5 px-3 py-1 rounded-full border border-white/5">
            <FaFlag className="text-[#00FF87]" />
            <p className="font-medium text-sm">{country}</p>
          </div>
          <span className="text-[#CCFF00] bg-[#CCFF00]/10 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">{role}</span>
        </div>
        
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-5"></div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Batting Style</span>
            <span className="text-white font-medium">{battingStyle}</span>
          </div>

          <div className="flex justify-between items-center pt-2">
            <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Base Price</p>
                <p className="font-extrabold text-xl text-white flex items-center gap-1">
                    <span className="text-[#FFD700]">$</span>{(price / 1000000).toFixed(1)}M
                </p>
            </div>
            <motion.button
              whileHover={!isSelected ? { scale: 1.05, boxShadow: "0 0 15px rgba(204,255,0,0.5)" } : {}}
              whileTap={!isSelected ? { scale: 0.95 } : {}}
              onClick={handleChoosePlayer}
              disabled={isSelected}
              className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 ${isSelected ? 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed' : 'bg-gradient-to-r from-[#CCFF00] to-[#A3CC00] text-black shadow-md'}`}
            >
              {isSelected ? "Selected" : "Choose Player"}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PlayerCard;
