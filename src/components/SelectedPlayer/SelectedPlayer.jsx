import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaInfoCircle } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';

const SelectedPlayer = ({selectedPlayer, setSelectedPlayer, coin, setCoin}) => {

    const handleDeletePlayer = (player) => {
        const filteredPlayer = selectedPlayer.filter(
            (sp) => sp.id !== player.id
        )
        setSelectedPlayer(filteredPlayer);
        setCoin(coin + player.price)
    }

    return (
        <div className="min-h-[400px]">
           <div className='space-y-4 mt-8'>
            {selectedPlayer.length === 0 ? (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className='mt-10 flex flex-col items-center justify-center h-80 bg-[#111827] rounded-3xl border border-white/5 shadow-2xl mb-32'
                >
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                        <FaInfoCircle className="text-4xl text-gray-500" />
                    </div>
                    <h2 className='text-2xl font-bold text-white mb-2'>No Players Selected</h2>
                    <p className="text-gray-400">Go to the Available tab to assemble your dream team.</p>
                </motion.div> 
            ) : (
                <div className="mb-32">
                    <AnimatePresence>
                        {selectedPlayer.map((player, index) => (
                            <motion.div 
                                key={player.id} 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                className='flex flex-col md:flex-row items-center gap-6 justify-between p-6 bg-[#111827] rounded-2xl border border-white/5 shadow-lg hover:shadow-[0_10px_30px_rgba(204,255,0,0.1)] hover:border-[#CCFF00]/30 transition-all group mb-4'
                            >
                                <div className='flex items-center gap-6 w-full'>
                                    <div className="w-24 h-24 rounded-xl overflow-hidden shadow-inner flex-shrink-0">
                                        <img className='w-full h-full object-cover object-top' src={player.image} alt={player.name} />
                                    </div>
                                    <div className='flex-1'>
                                        <h2 className='text-xl font-bold text-white mb-1 flex items-center gap-2'>
                                            {player.name}
                                        </h2>
                                        <p className="text-gray-400 text-sm mb-2">{player.role}</p>
                                        <p className="text-sm font-semibold text-[#CCFF00]">${(player.price / 1000000).toFixed(1)}M</p>
                                    </div>
                                </div>
                                <motion.button 
                                    whileHover={{ scale: 1.1, rotate: 10 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleDeletePlayer(player)} 
                                    className='w-12 h-12 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors flex-shrink-0'
                                >
                                    <MdDelete className="text-xl" />
                                </motion.button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )} 
           </div>
        </div>
    );
};

export default SelectedPlayer;