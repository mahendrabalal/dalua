import React from 'react';
import { Icons } from '../ui/Icons';

interface HeroProps {
    onAskLuna: () => void;
    onViewMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onAskLuna, onViewMenu }) => {
    return (
        <header className="relative h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1200&auto=format&fit=crop"
                    alt="Artisanal Cake"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/40 to-dark-900"></div>
            </div>

            <div className="relative z-10 text-center px-6 max-w-xl mx-auto mt-20">
                <div className="inline-block border border-gold-400/50 px-4 py-1 rounded-full mb-6 backdrop-blur-sm">
                    <span className="text-gold-300 text-xs tracking-[0.2em] uppercase font-semibold">Artisanal Confectionery</span>
                </div>
                <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">
                    Taste the <br />
                    <span className="italic text-gold-400">Moonlight</span>
                </h1>
                <p className="text-gray-200 text-lg mb-8 font-light leading-relaxed">
                    Handcrafted cakes and desserts made with love for your special moments.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-20">
                    <button
                        onClick={onViewMenu}
                        className="bg-gold-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-gold-600 transition-all shadow-lg shadow-gold-500/20"
                    >
                        View Menu
                    </button>
                    <button
                        onClick={onAskLuna}
                        className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                    >
                        <span>Ask Luna</span>
                        <Icons.MessageCircle />
                    </button>
                </div>
            </div>
        </header>
    );
};
