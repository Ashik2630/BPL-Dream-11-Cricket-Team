import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaTrophy, FaBroadcastTower } from 'react-icons/fa';

const statsData = [
    {
        id: 1,
        title: "Active Managers",
        value: "2.4M+",
        icon: <FaUsers className="text-4xl text-[#CCFF00]" />,
        desc: "Building their Dream 11 daily."
    },
    {
        id: 2,
        title: "Total Prize Pool",
        value: "$5.2M",
        icon: <FaTrophy className="text-4xl text-[#FFD700]" />,
        desc: "Distributed this season alone."
    },
    {
        id: 3,
        title: "Live Matches",
        value: "14",
        icon: <FaBroadcastTower className="text-4xl text-[#00FF87]" />,
        desc: "Currently happening worldwide."
    }
];

const PlatformHighlights = () => {
    return (
        <section className="container mx-auto py-20 px-5 relative z-10">
            <div className="text-center mb-12">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold font-inter"
                >
                    Platform <span className="text-[#CCFF00]">Highlights</span>
                </motion.h2>
                <p className="text-gray-400 mt-4 text-lg">Join the fastest growing fantasy cricket league in the world.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {statsData.map((stat, index) => (
                    <motion.div
                        key={stat.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.5 }}
                        whileHover={{ y: -10 }}
                        className="bg-[#111827] border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-[0_10px_30px_rgba(204,255,0,0.15)] hover:border-[#CCFF00]/30 transition-all cursor-pointer group"
                    >
                        <div className="mb-6 p-4 rounded-full bg-black/50 border border-white/5 group-hover:scale-110 transition-transform">
                            {stat.icon}
                        </div>
                        <h3 className="text-gray-400 text-lg font-medium mb-2">{stat.title}</h3>
                        <h4 className="text-4xl font-extrabold text-white mb-3">{stat.value}</h4>
                        <p className="text-sm text-gray-500">{stat.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default PlatformHighlights;
