import React from 'react';
import { PRODUCTS } from '../../data';
import { Icons } from '../ui/Icons';
import { ImageLoader } from '../ui/ImageLoader';

export const Gallery: React.FC = () => {
    return (
        <section className="bg-white py-4 overflow-hidden">
            <div className="flex gap-1 animate-scroll-left">
                {/* Custom images + Products for infinite scroll illusion */}
                {[{ url: '/images/image8.png', title: 'Delicious' }, { url: '/images/image6.jpg', title: 'Forest Fruits' }, { url: '/images/image7.png', title: 'Creamy Layer' }, { url: '/images/image4.png', title: 'Citrus' }, { url: '/images/image5.png', title: 'Ninho' }, ...PRODUCTS].map((item, idx) => (
                    <div key={`gallery-${idx}`} className="w-48 h-48 shrink-0 relative group">
                        <ImageLoader src={item.url} alt={item.title} className="w-full h-full object-cover transition-all duration-500" />
                        <div className="absolute inset-0 bg-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Icons.Instagram />
                        </div>
                    </div>
                ))}
                {/* Repeat for infinite scroll */}
                {[{ url: '/images/image8.png', title: 'Delicious' }, { url: '/images/image6.jpg', title: 'Forest Fruits' }, { url: '/images/image7.png', title: 'Creamy Layer' }, { url: '/images/image4.png', title: 'Citrus' }, { url: '/images/image5.png', title: 'Ninho' }, ...PRODUCTS].map((item, idx) => (
                    <div key={`gallery-2-${idx}`} className="w-48 h-48 shrink-0 relative group">
                        <ImageLoader src={item.url} alt={item.title} className="w-full h-full object-cover transition-all duration-500" />
                        <div className="absolute inset-0 bg-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Icons.Instagram />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
