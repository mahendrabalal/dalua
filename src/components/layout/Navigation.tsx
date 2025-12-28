import React, { useState, useEffect } from 'react';
import { Icons } from '../ui/Icons';

interface NavigationProps {
    onMenuClick: () => void;
    onCartClick: () => void;
    onViewMenu: () => void;
    onNavigate?: (page: string) => void;
    currentPage?: string;
}

export const Navigation: React.FC<NavigationProps> = ({
    onMenuClick,
    onCartClick,
    onViewMenu,
    onNavigate,
    currentPage = 'home'
}) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (page: string) => {
        if (onNavigate) {
            onNavigate(page);
        }
    };

    const isActive = (page: string) => currentPage === page;

    return (
        <nav className={`fixed top-0 w-full z-30 transition-all duration-300 ${scrolled ? 'bg-dark-900/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'}`}>
            <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-white">
                <button onClick={() => handleNavClick('home')} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full border-2 border-gold-400 p-0.5 relative overflow-hidden group-hover:border-white transition-colors">
                        <img src="/images/logo/logo.jpg" alt="Dalua Logo" className="w-full h-full object-cover rounded-full" />
                    </div>
                    <span className="font-serif font-bold text-lg tracking-wide group-hover:text-gold-400 transition-colors">DALUA COM AMOR</span>
                </button>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <button
                        onClick={onViewMenu}
                        className="text-sm font-medium hover:text-gold-400 transition-colors uppercase tracking-wider"
                    >
                        Menu
                    </button>
                    <button
                        onClick={() => handleNavClick('about')}
                        className={`text-sm font-medium transition-colors uppercase tracking-wider ${isActive('about') ? 'text-gold-400' : 'hover:text-gold-400'
                            }`}
                    >
                        About Us
                    </button>
                    <button
                        onClick={() => handleNavClick('contact')}
                        className={`text-sm font-medium transition-colors uppercase tracking-wider ${isActive('contact') ? 'text-gold-400' : 'hover:text-gold-400'
                            }`}
                    >
                        Contact
                    </button>
                </div>

                <div className="flex gap-4 items-center">
                    <button
                        onClick={onCartClick}
                        aria-label="Cart"
                        className="hover:text-gold-400 transition-colors relative"
                    >
                        <Icons.ShoppingBag />
                        {/* Optional badge placeholder */}
                        {/* <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold-500 rounded-full"></span> */}
                    </button>
                    <button
                        onClick={onMenuClick}
                        aria-label="Menu"
                        className="hover:text-gold-400 transition-colors md:hidden"
                    >
                        <Icons.Menu />
                    </button>
                </div>
            </div>
        </nav>
    );
};
