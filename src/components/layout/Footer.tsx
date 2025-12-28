import React from 'react';
import { Icons } from '../ui/Icons';

interface FooterProps {
    onViewMenu?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onViewMenu }) => {
    return (
        <footer className="bg-dark-900 text-white pt-20 pb-6 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border-2 border-gold-400 p-0.5 relative overflow-hidden">
                            <img src="/images/logo/logo.jpg" alt="Dalua Logo" className="w-full h-full object-cover rounded-full" />
                        </div>
                        <span className="font-serif font-bold text-lg tracking-wide">DALUA COM AMOR</span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                        Elevating sweet moments with artisanal confectionery. Based in the city, delivered to your heart.
                    </p>
                </div>

                <div>
                    <h4 className="font-serif text-lg mb-6 text-gold-400">Quick Links</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li><button onClick={onViewMenu} className="hover:text-white transition-colors text-left">Menu</button></li>
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Delivery Info</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-serif text-lg mb-6 text-gold-400">Connect</h4>
                    <div className="flex gap-4 mb-6">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all">
                            <Icons.Instagram />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all">
                            <Icons.MessageCircle />
                        </a>
                    </div>
                    <p className="text-gray-500 text-xs">
                        Orders require 24h notice.
                    </p>
                </div>
            </div>

            <div className="text-center border-t border-white/5 pt-6 text-gray-600 text-xs">
                © 2024 Dalua Com Amor. All rights reserved.
            </div>
        </footer>
    );
};
