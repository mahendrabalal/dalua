
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CartProvider } from './src/context/CartContext';
import { Navigation } from './src/components/layout/Navigation';
import { MobileMenu } from './src/components/layout/MobileMenu';
import { Footer } from './src/components/layout/Footer';
import { ShoppingCart } from './src/components/features/ShoppingCart';
import { ChatWidget } from './src/components/features/ChatWidget';
import { ProductMenu } from './src/components/features/ProductMenu';
import { Hero } from './src/components/sections/Hero';
import { FeaturedProducts } from './src/components/sections/FeaturedProducts';
import { StorySection } from './src/components/sections/StorySection';
import { AboutUs } from './src/components/sections/AboutUs';
import { Gallery } from './src/components/sections/Gallery';

const App = () => {
    const [chatOpen, setChatOpen] = useState(false);
    const [initialMsg, setInitialMsg] = useState<string | undefined>(undefined);
    const [menuOpen, setMenuOpen] = useState(false); // This is sidebar menu
    const [cartOpen, setCartOpen] = useState(false);
    const [productMenuOpen, setProductMenuOpen] = useState(false);

    const handleAskLuna = () => {
        setInitialMsg("I need help choosing a cake for a special occasion!");
        setChatOpen(true);
    }

    return (
        <div className="min-h-screen bg-dark-900 font-sans selection:bg-gold-500 selection:text-white">
            <Navigation
                onMenuClick={() => setMenuOpen(true)}
                onCartClick={() => setCartOpen(true)}
                onViewMenu={() => setProductMenuOpen(true)}
            />
            <MobileMenu
                isOpen={menuOpen}
                setIsOpen={setMenuOpen}
                onViewMenu={() => setProductMenuOpen(true)}
            />
            <ShoppingCart isOpen={cartOpen} setIsOpen={setCartOpen} />
            <ProductMenu isOpen={productMenuOpen} setIsOpen={setProductMenuOpen} />

            <Hero onAskLuna={handleAskLuna} onViewMenu={() => setProductMenuOpen(true)} />
            <FeaturedProducts onViewMenu={() => setProductMenuOpen(true)} />
            <StorySection />
            <AboutUs onViewMenu={() => setProductMenuOpen(true)} />
            <Gallery />
            <Footer onViewMenu={() => setProductMenuOpen(true)} />
            <ChatWidget isOpen={chatOpen} setIsOpen={setChatOpen} initialMessage={initialMsg} />
        </div>
    );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
    <CartProvider>
        <App />
    </CartProvider>
);
