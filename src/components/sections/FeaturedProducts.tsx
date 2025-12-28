import React from 'react';
import { PRODUCTS } from '../../data';
import { Icons } from '../ui/Icons';
import { ImageLoader } from '../ui/ImageLoader';

interface FeaturedProductsProps {
    onViewMenu: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onViewMenu }) => {
    return (
        <section className="py-20 bg-dark-900 text-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl mb-2">Signature Cakes</h2>
                        <div className="h-1 w-20 bg-gold-500"></div>
                    </div>
                    <button
                        onClick={onViewMenu}
                        className="text-gold-400 text-sm font-semibold flex items-center gap-1 hover:text-white transition-colors"
                    >
                        View All <Icons.ChevronRight />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PRODUCTS.map(product => (
                        <div key={product.id} className="group relative">
                            <div className="aspect-[4/5] overflow-hidden rounded-xl bg-gray-800 mb-4">
                                <ImageLoader
                                    src={product.url}
                                    alt={product.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                                />
                                <div className="absolute top-3 left-3 bg-dark-900/80 backdrop-blur px-3 py-1 rounded-full border border-white/10">
                                    <span className="text-xs font-medium text-gold-300 uppercase tracking-wider">{product.category}</span>
                                </div>
                            </div>
                            <h3 className="font-serif text-xl mb-1 group-hover:text-gold-400 transition-colors">{product.title}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <span className="flex items-center gap-1"><Icons.Star /> 4.9</span>
                                <span>•</span>
                                <span>{product.likes} favorites</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
