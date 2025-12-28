import React from 'react';
import { Icons } from '../ui/Icons';
import { useCart } from '../../context/CartContext';
import { ImageLoader } from '../ui/ImageLoader';

interface ShoppingCartProps {
    isOpen: boolean;
    setIsOpen: (v: boolean) => void;
}

export const ShoppingCart: React.FC<ShoppingCartProps> = ({ isOpen, setIsOpen }) => {
    const { items: cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Cart Drawer */}
            <div className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white z-50 transform transition-transform duration-300 ease-in-out shadow-2xl flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}>
                {/* Header */}
                <div className="p-6 border-b border-gray-200 bg-dark-900 text-white">
                    <div className="flex items-center justify-between">
                        <h2 className="font-serif text-2xl font-bold">Shopping Cart</h2>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/60 hover:text-white transition-colors p-2"
                        >
                            <Icons.Close />
                        </button>
                    </div>
                    {cartItems.length > 0 && (
                        <p className="text-white/60 text-sm mt-1">{cartItems.reduce((sum, item) => sum + item.quantity, 0)} item(s)</p>
                    )}
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <Icons.ShoppingBag className="text-gray-300 mb-4" />
                            <p className="text-gray-500 text-lg mb-2">Your cart is empty</p>
                            <p className="text-gray-400 text-sm">Start adding delicious cakes!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg relative group">
                                    {/* Product Image */}
                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                                        <ImageLoader
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-dark-900 truncate">{item.title}</h3>
                                        <p className="text-xs text-gray-400">{item.category}</p>
                                        <p className="text-gold-500 font-semibold">${item.price.toFixed(2)}</p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-200 transition-colors flex items-center justify-center"
                                        >
                                            -
                                        </button>
                                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-200 transition-colors flex items-center justify-center"
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Remove button */}
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs hover:bg-red-600"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-gray-200 bg-gray-50">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-semibold text-lg">Total:</span>
                            <span className="font-serif text-2xl font-bold text-gold-500">
                                ${getTotalPrice().toFixed(2)}
                            </span>
                        </div>
                        <button className="w-full bg-gold-500 text-white py-4 rounded-full font-semibold hover:bg-gold-600 transition-colors">
                            Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};
