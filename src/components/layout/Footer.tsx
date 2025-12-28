import React from 'react';
import { Icons } from '../ui/Icons';

interface FooterProps {
    onViewMenu?: () => void;
    onNavigate?: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onViewMenu, onNavigate }) => {
    const handleNavClick = (page: string) => {
        if (onNavigate) {
            onNavigate(page);
        }
    };

    return (
        <footer className="bg-dark-900 text-white pt-20 pb-6 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                {/* Brand */}
                <div className="md:col-span-1">
                    <button onClick={() => handleNavClick('home')} className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full border-2 border-gold-400 p-0.5 relative overflow-hidden">
                            <img src="/images/logo/logo.jpg" alt="Dalua Logo" className="w-full h-full object-cover rounded-full" />
                        </div>
                        <span className="font-serif font-bold text-lg tracking-wide">DALUA COM AMOR</span>
                    </button>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                        Elevating sweet moments with artisanal confectionery. Based in the city, delivered to your heart.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-serif text-lg mb-6 text-gold-400">Quick Links</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>
                            <button onClick={onViewMenu} className="hover:text-white transition-colors text-left">
                                Menu
                            </button>
                        </li>
                        <li>
                            <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors text-left">
                                About Us
                            </button>
                        </li>
                        <li>
                            <button onClick={() => handleNavClick('contact')} className="hover:text-white transition-colors text-left">
                                Contact
                            </button>
                        </li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="font-serif text-lg mb-6 text-gold-400">Contact</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li className="flex items-center gap-2">
                            <Icons.Phone className="w-4 h-4 text-gold-400" />
                            <span>+55 (11) 99999-9999</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Icons.Mail className="w-4 h-4 text-gold-400" />
                            <span>contato@daluacomamor.com</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Icons.MapPin className="w-4 h-4 text-gold-400" />
                            <span>Porto Norte Shopping</span>
                        </li>
                    </ul>
                </div>

                {/* Connect */}
                <div>
                    <h4 className="font-serif text-lg mb-6 text-gold-400">Connect</h4>
                    <div className="flex gap-4 mb-6">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all">
                            <Icons.Instagram />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all">
                            <Icons.Facebook />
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

            <div className="max-w-6xl mx-auto px-6 border-t border-white/5 pt-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-xs">
                    <p>© 2024 Dalua Com Amor. All rights reserved.</p>
                    <div className="flex gap-6">
                        <button onClick={() => handleNavClick('about')} className="hover:text-gray-400 transition-colors">
                            Privacy Policy
                        </button>
                        <button onClick={() => handleNavClick('contact')} className="hover:text-gray-400 transition-colors">
                            Terms of Service
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};
