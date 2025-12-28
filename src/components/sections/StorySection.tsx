import React from 'react';
import { ImageLoader } from '../ui/ImageLoader';

export const StorySection: React.FC = () => {
    return (
        <section className="py-24 bg-white text-dark-900">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 relative">
                    <div className="aspect-square rounded-full overflow-hidden border-[1px] border-dark-900 p-2">
                        <ImageLoader
                            src="/images/image2.png"
                            alt="Making cake"
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-100 rounded-full -z-10"></div>
                    <div className="absolute top-0 left-0 w-full h-full border border-dashed border-gray-300 rounded-full animate-spin-slow" style={{ animationDuration: '20s' }}></div>
                </div>

                <div className="order-1 md:order-2">
                    <span className="text-gold-500 font-serif italic text-xl mb-2 block">Our Philosophy</span>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-dark-900">
                        Dalua <br />
                        Com Amor.
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                        "Dalua Com Amor" isn't just a name, it's a promise. We believe that every celebration deserves a centerpiece that tastes as magical as it looks.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        From our signature <strong>Naked Cakes</strong> to our portable <strong>Bolo no Pote</strong>, every recipe is crafted with premium ingredients and a touch of moonlight magic.
                    </p>

                    <div className="flex gap-4">
                        <div className="text-center px-4 py-3 bg-gray-50 rounded-lg">
                            <span className="block font-bold text-2xl text-dark-900">25+</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Recipes</span>
                        </div>
                        <div className="text-center px-4 py-3 bg-gray-50 rounded-lg">
                            <span className="block font-bold text-2xl text-dark-900">100%</span>
                            <span className="text-xs text-gray-500 uppercase tracking-wide">Artisanal</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
