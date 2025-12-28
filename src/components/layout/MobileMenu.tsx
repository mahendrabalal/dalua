import React from 'react';
import { Icons } from '../ui/Icons';

interface MobileMenuProps {
    isOpen: boolean;
    setIsOpen: (v: boolean) => void;
    onViewMenu: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, setIsOpen, onViewMenu }) => {
    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Menu Drawer */}
            <div className={`fixed top-0 right-0 h-full w-80 bg-dark-900 text-white z-50 transform transition-transform duration-300 ease-in-out shadow-2xl ${isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}>
                <div className="p-6 border-b border-white/10">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full border-2 border-gold-400 p-0.5 relative overflow-hidden">
                                <img src="/images/logo/logo.jpg" alt="Dalua Logo" className="w-full h-full object-cover rounded-full" />
                            </div>
                            <span className="font-serif font-bold text-lg tracking-wide">DALUA COM AMOR</span>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/60 hover:text-white transition-colors p-2"
                        >
                            <Icons.Close />
                        </button>
                    </div>
                </div>

                <nav className="p-6 space-y-6">
                    <button
                        className="block text-lg font-semibold hover:text-gold-400 transition-colors text-left w-full"
                        onClick={() => {
                            setIsOpen(false);
                            onViewMenu();
                        }}
                    >
                        Menu
                    </button>
                    <a
                        href="#about"
                        className="block text-lg font-semibold hover:text-gold-400 transition-colors"
                        onClick={() => setIsOpen(false)}
                    >
                        About Us
                    </a>
                    <a
                        href="#"
                        className="block text-lg font-semibold hover:text-gold-400 transition-colors"
                        onClick={() => setIsOpen(false)}
                    >
                        Delivery Info
                    </a>
                    <a
                        href="#"
                        className="block text-lg font-semibold hover:text-gold-400 transition-colors"
                        onClick={() => setIsOpen(false)}
                    >
                        Contact
                    </a>
                    <div className="pt-6 border-t border-white/10">
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all"
                            >
                                <Icons.Instagram />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all"
                            >
                                <Icons.MessageCircle />
                            </a>
                        </div>
                    </div>
                </nav>
            </div>
        </>
    );
};
