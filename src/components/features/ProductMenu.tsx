import React, { useState } from 'react';
import { PRODUCTS } from '../../data';
import { Icons } from '../ui/Icons';
import { ImageLoader } from '../ui/ImageLoader';
import { useCart } from '../../context/CartContext';

interface ProductMenuProps {
    isOpen: boolean;
    setIsOpen: (v: boolean) => void;
}

export const ProductMenu: React.FC<ProductMenuProps> = ({ isOpen, setIsOpen }) => {
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [addedProductId, setAddedProductId] = useState<string | null>(null);
    const { addToCart } = useCart();

    const handleAddToCart = (product: typeof PRODUCTS[0]) => {
        addToCart({
            id: product.id,
            title: product.title,
            price: 45.00,
            image: product.url,
            category: product.category,
        });
        // Show visual feedback
        setAddedProductId(product.id);
        setTimeout(() => setAddedProductId(null), 1500);
    };

    // Extract unique categories, add 'All'
    const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

    const filteredProducts = activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeCategory);

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Modal Container - Only render when open to prevent blocking clicks */}
            {isOpen && (
                <div className="fixed inset-x-0 bottom-0 md:inset-0 md:flex md:items-center md:justify-center z-50">

                    {/* Modal Content */}
                    <div className="bg-white w-full h-[90vh] md:h-[85vh] md:max-w-5xl md:rounded-2xl shadow-2xl flex flex-col transform transition-transform duration-500 ease-out translate-y-0 md:scale-100">

                        {/* Header */}
                        <div className="p-6 md:p-8 flex justify-between items-center border-b border-gray-100 bg-white md:rounded-t-2xl">
                            <div>
                                <span className="text-gold-500 font-serif italic tracking-wide">Our Collection</span>
                                <h2 className="font-serif text-3xl md:text-4xl text-dark-900 font-bold mt-1">The Menu</h2>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-dark-900 hover:bg-dark-900 hover:text-white transition-all"
                            >
                                <Icons.Close />
                            </button>
                        </div>

                        {/* Categories Tabs */}
                        <div className="px-6 md:px-8 py-4 border-b border-gray-100 overflow-x-auto no-scrollbar">
                            <div className="flex gap-3 min-w-max">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                                            ? 'bg-dark-900 text-white shadow-lg shadow-dark-900/20'
                                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Products Grid */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/50 md:rounded-b-2xl">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredProducts.map(product => (
                                    <div key={product.id} className="group bg-white rounded-xl p-3 shadow-sm hover:shadow-xl hover:shadow-gold-500/10 transition-all duration-300 border border-transparent hover:border-gold-400/20 flex gap-4 md:block">
                                        {/* Image */}
                                        <div className="w-24 h-24 md:w-full md:h-56 shrink-0 rounded-lg overflow-hidden relative bg-gray-100">
                                            <ImageLoader
                                                src={product.url}
                                                alt={product.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-dark-900 uppercase tracking-wider md:flex hidden">
                                                {product.category}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex flex-col justify-center flex-1 md:mt-4 md:px-1">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="font-serif text-lg font-bold text-dark-900 leading-tight">{product.title}</h3>
                                                <span className="font-bold text-gold-500 block md:hidden">$45</span>
                                            </div>
                                            <p className="text-xs text-gray-400 mb-3 line-clamp-2">
                                                Artisanal layers with premium fillings and handcrafted decorations.
                                            </p>

                                            <div className="flex items-center justify-between mt-auto">
                                                <span className="font-bold text-xl text-dark-900 hidden md:block">$45.00</span>
                                                <button
                                                    onClick={() => handleAddToCart(product)}
                                                    className={`text-sm font-medium px-4 py-2 rounded-lg transition-all w-full md:w-auto ${addedProductId === product.id
                                                        ? 'bg-green-500 text-white scale-105'
                                                        : 'bg-dark-900 text-white hover:bg-gold-500'
                                                        }`}
                                                >
                                                    {addedProductId === product.id ? '✓ Added!' : 'Add to Cart'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {filteredProducts.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                                    <p>No products found in this category.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
