import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from 'react-icons/fa';
import logo from '../../assets/logo.png';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-[#050810] border-t border-white/5 pt-16 pb-8 mt-20 relative z-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <img src={logo} alt="Dream 11 Logo" className="w-20" />
                        <p className="text-gray-400 leading-relaxed max-w-sm">
                            Experience the ultimate fantasy cricket league. Build your dream team, compete with managers worldwide, and win exclusive rewards.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 font-inter tracking-wide">Quick Navigation</h3>
                        <ul className="space-y-3">
                            {['Home', 'Live Market', 'My Squad', 'Leaderboard', 'Contact Support'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-[#CCFF00] transition-colors duration-300 flex items-center gap-2 group">
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#CCFF00] transition-colors"></span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Developer Info */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 font-inter tracking-wide">Connect With Developer</h3>
                        <p className="text-gray-400 mb-6">Let's build something amazing together. Reach out for collaborations or freelance opportunities.</p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#CCFF00] hover:text-black transition-all duration-300">
                                <FaGithub className="text-xl" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#CCFF00] hover:text-black transition-all duration-300">
                                <FaLinkedin className="text-xl" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#CCFF00] hover:text-black transition-all duration-300">
                                <FaTwitter className="text-xl" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="w-full h-px bg-white/10 mb-8"></div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Dream 11 Fantasy League. All rights reserved.
                    </p>
                    <button 
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#CCFF00] transition-colors"
                    >
                        Back to Top <FaArrowUp />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
