import React, { use, useState } from 'react';
import { motion } from 'framer-motion';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';
import SelectedPlayer from '../SelectedPlayer/SelectedPlayer';

const Players = ({playersPromise, coin, setCoin}) => {
    const players = use(playersPromise);
    const [selectedType, setSelectedType] = useState('available');
    const [selectedPlayer, setSelectedPlayer] = useState([]);

    return (
        <section className='container mx-auto px-5 mt-20 mb-20 relative z-10'>
            <div className='flex flex-col md:flex-row justify-between items-center mb-10 gap-6'>
                 <h1 className="text-3xl md:text-4xl font-bold font-inter text-white">
                    {selectedType === 'available' ? 'Available Players' : `Selected Squad (${selectedPlayer.length}/11)`}
                 </h1>

                 <div className="bg-[#111827] p-1.5 rounded-full flex border border-white/10 shadow-lg">
                    <button 
                        onClick={() => setSelectedType('available')}
                        className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${selectedType === 'available' ? 'bg-[#CCFF00] text-black shadow-[0_0_15px_rgba(204,255,0,0.4)]' : "text-gray-400 hover:text-white"}`}
                    >
                        Available
                    </button>
                    <button
                        onClick={() => setSelectedType('selected')}
                        className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${selectedType === 'selected' ? "bg-[#CCFF00] text-black shadow-[0_0_15px_rgba(204,255,0,0.4)]": "text-gray-400 hover:text-white"}`}
                    >
                        Selected ({selectedPlayer.length})
                    </button>
                 </div>
            </div>

            <motion.div 
                key={selectedType}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                {selectedType === 'available' ? (
                    <AvailablePlayers 
                        players={players}  
                        coin={coin} 
                        setCoin={setCoin}
                        selectedPlayer={selectedPlayer} 
                        setSelectedPlayer={setSelectedPlayer}
                    />
                ) : (
                    <SelectedPlayer 
                        selectedPlayer={selectedPlayer} 
                        setSelectedPlayer={setSelectedPlayer}
                        coin={coin} 
                        setCoin={setCoin}
                    />
                )}
            </motion.div>
        </section>
    );
};

export default Players;