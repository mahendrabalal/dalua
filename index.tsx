
import React, { useState, useEffect } from 'react';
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
import { AboutPage } from './src/components/pages/AboutPage';
import { ContactPage } from './src/components/pages/ContactPage';

type Page = 'home' | 'about' | 'contact';

const App = () => {
    const [chatOpen, setChatOpen] = useState(false);
    const [initialMsg, setInitialMsg] = useState<string | undefined>(undefined);
    const [menuOpen, setMenuOpen] = useState(false); // This is sidebar menu
    const [cartOpen, setCartOpen] = useState(false);
    const [productMenuOpen, setProductMenuOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState<Page>('home');

    // Handle hash-based routing
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.slice(1);
            if (hash === 'about') setCurrentPage('about');
            else if (hash === 'contact') setCurrentPage('contact');
            else setCurrentPage('home');
        };

        // Initial check
        handleHashChange();

        // Listen for hash changes
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const handleNavigate = (page: string) => {
        if (page === 'home') {
            window.location.hash = '';
            setCurrentPage('home');
        } else {
            window.location.hash = page;
        }
        // Scroll to top on navigation
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleAskLuna = () => {
        setInitialMsg("I need help choosing a cake for a special occasion!");
        setChatOpen(true);
    }

    // Render page content based on current route
    const renderPageContent = () => {
        switch (currentPage) {
            case 'about':
                return (
                    <AboutPage
                        onViewMenu={() => setProductMenuOpen(true)}
                        onNavigate={handleNavigate}
                    />
                );
            case 'contact':
                return (
                    <ContactPage
                        onViewMenu={() => setProductMenuOpen(true)}
                        onNavigate={handleNavigate}
                    />
                );
            default:
                return (
                    <>
                        <Hero onAskLuna={handleAskLuna} onViewMenu={() => setProductMenuOpen(true)} />
                        <FeaturedProducts onViewMenu={() => setProductMenuOpen(true)} />
                        <StorySection />
                        <AboutUs onViewMenu={() => setProductMenuOpen(true)} />
                        <Gallery />
                    </>
                );
        }
    };

    return (
        <div className="min-h-screen bg-dark-900 font-sans selection:bg-gold-500 selection:text-white">
            <Navigation
                onMenuClick={() => setMenuOpen(true)}
                onCartClick={() => setCartOpen(true)}
                onViewMenu={() => setProductMenuOpen(true)}
                onNavigate={handleNavigate}
                currentPage={currentPage}
            />
            <MobileMenu
                isOpen={menuOpen}
                setIsOpen={setMenuOpen}
                onViewMenu={() => setProductMenuOpen(true)}
                onNavigate={handleNavigate}
            />
            <ShoppingCart isOpen={cartOpen} setIsOpen={setCartOpen} />
            <ProductMenu isOpen={productMenuOpen} setIsOpen={setProductMenuOpen} />

            {renderPageContent()}

            <Footer
                onViewMenu={() => setProductMenuOpen(true)}
                onNavigate={handleNavigate}
            />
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
