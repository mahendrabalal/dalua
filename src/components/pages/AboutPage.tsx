import React from 'react';
import { Icons } from '../ui/Icons';
import { ImageLoader } from '../ui/ImageLoader';

interface AboutPageProps {
    onViewMenu: () => void;
    onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onViewMenu, onNavigate }) => {
    return (
        <section className="bg-dark-900 text-white min-h-screen pt-24">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)',
                    backgroundSize: '50px 50px'
                }}></div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 via-transparent to-transparent"></div>

                <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
                        <button onClick={() => onNavigate('home')} className="hover:text-gold-400 transition-colors">Home</button>
                        <span>/</span>
                        <span className="text-gold-400">About Us</span>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="inline-block px-4 py-2 bg-gold-400/10 text-gold-400 rounded-full text-sm font-semibold mb-6 tracking-wider">
                                OUR STORY
                            </span>
                            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight">
                                Crafting <span className="text-gold-400">Sweet Memories</span> Since 2020
                            </h1>
                            <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                At Dalua Com Amor, every cake tells a story. What began as a passion project in a small home kitchen has blossomed into a beloved artisanal confectionery, bringing joy to hundreds of celebrations across the region.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <button
                                    onClick={onViewMenu}
                                    className="bg-gold-500 text-dark-900 px-8 py-3 rounded-full font-semibold hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/20 flex items-center gap-2"
                                >
                                    Explore Our Menu
                                    <Icons.ChevronRight />
                                </button>
                                <button
                                    onClick={() => onNavigate('contact')}
                                    className="bg-transparent text-white border-2 border-gold-400 px-8 py-3 rounded-full font-semibold hover:bg-gold-400/10 transition-all"
                                >
                                    Get in Touch
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-[4/5] rounded-2xl overflow-hidden border-2 border-gold-400/20 shadow-2xl shadow-gold-500/10">
                                <ImageLoader
                                    src="/images/image2.png"
                                    alt="Our Kitchen"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Floating Badge */}
                            <div className="absolute -bottom-6 -left-6 bg-dark-800 border border-gold-400/30 rounded-xl p-6 shadow-xl">
                                <div className="text-gold-400 font-serif text-4xl font-bold">4+</div>
                                <div className="text-gray-400 text-sm">Years of Excellence</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mission & Vision */}
            <div className="bg-dark-800/50 py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Purpose</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">Guiding principles that drive every creation from our kitchen</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Mission */}
                        <div className="bg-gradient-to-br from-gold-400/10 to-transparent border border-gold-400/20 rounded-2xl p-8 hover:border-gold-400/40 transition-all group">
                            <div className="w-16 h-16 rounded-full bg-gold-400/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Icons.Target className="text-gold-400" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">Our Mission</h3>
                            <p className="text-gray-300 leading-relaxed">
                                To transform life's special moments into extraordinary memories through artisanal confectionery crafted with love, premium ingredients, and unwavering dedication to excellence. Every cake we create is a celebration of passion and precision.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="bg-gradient-to-br from-gold-400/10 to-transparent border border-gold-400/20 rounded-2xl p-8 hover:border-gold-400/40 transition-all group">
                            <div className="w-16 h-16 rounded-full bg-gold-400/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Icons.Eye className="text-gold-400" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">Our Vision</h3>
                            <p className="text-gray-300 leading-relaxed">
                                To become the region's most beloved artisanal bakery, known for innovative designs, exceptional flavors, and personalized experiences that make every customer feel truly special. We envision a world where every celebration deserves a masterpiece.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Key Statistics */}
            <div className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-gold-400/5 via-transparent to-gold-400/5"></div>
                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center group">
                            <div className="text-gold-400 font-serif text-5xl md:text-6xl font-bold mb-2 group-hover:scale-110 transition-transform">150+</div>
                            <div className="text-gray-400 uppercase tracking-wider text-sm">Cakes Created</div>
                        </div>
                        <div className="text-center group">
                            <div className="text-gold-400 font-serif text-5xl md:text-6xl font-bold mb-2 group-hover:scale-110 transition-transform">25+</div>
                            <div className="text-gray-400 uppercase tracking-wider text-sm">Unique Recipes</div>
                        </div>
                        <div className="text-center group">
                            <div className="text-gold-400 font-serif text-5xl md:text-6xl font-bold mb-2 group-hover:scale-110 transition-transform">98%</div>
                            <div className="text-gray-400 uppercase tracking-wider text-sm">Happy Customers</div>
                        </div>
                        <div className="text-center group">
                            <div className="text-gold-400 font-serif text-5xl md:text-6xl font-bold mb-2 group-hover:scale-110 transition-transform">4+</div>
                            <div className="text-gray-400 uppercase tracking-wider text-sm">Years Experience</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Our Story Timeline */}
            <div className="py-24 bg-dark-800/30">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-gold-400/10 text-gold-400 rounded-full text-sm font-semibold mb-6 tracking-wider">
                            OUR JOURNEY
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold">How We Started</h2>
                    </div>

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-400 via-gold-300 to-gold-400 transform md:-translate-x-1/2"></div>

                        {/* Timeline items */}
                        <div className="space-y-12">
                            {/* 2020 */}
                            <div className="relative pl-20 md:pl-0 md:grid md:grid-cols-2 md:gap-8 items-center">
                                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-gold-400 border-4 border-dark-900 transform md:-translate-x-1/2 z-10 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-dark-900 rounded-full"></div>
                                </div>
                                <div className="md:text-right md:pr-12">
                                    <div className="text-gold-400 font-bold text-xl mb-2">2020</div>
                                    <h3 className="font-serif text-xl font-bold mb-2">The Beginning</h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        Founded by Andrea with a dream and a small home kitchen. What started as baking for family events quickly grew into something extraordinary.
                                    </p>
                                </div>
                                <div className="hidden md:block"></div>
                            </div>

                            {/* 2021 */}
                            <div className="relative pl-20 md:pl-0 md:grid md:grid-cols-2 md:gap-8 items-center">
                                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-gold-500 border-4 border-dark-900 transform md:-translate-x-1/2 z-10"></div>
                                <div className="hidden md:block"></div>
                                <div className="md:pl-12">
                                    <div className="text-gold-500 font-bold text-xl mb-2">2021</div>
                                    <h3 className="font-serif text-xl font-bold mb-2">Growing Community</h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        Word spread through social media and referrals. Introduced our signature Naked Cake collection that became an instant favorite.
                                    </p>
                                </div>
                            </div>

                            {/* 2022 */}
                            <div className="relative pl-20 md:pl-0 md:grid md:grid-cols-2 md:gap-8 items-center">
                                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-gold-400 border-4 border-dark-900 transform md:-translate-x-1/2 z-10"></div>
                                <div className="md:text-right md:pr-12">
                                    <div className="text-gold-400 font-bold text-xl mb-2">2022</div>
                                    <h3 className="font-serif text-xl font-bold mb-2">Innovation Era</h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        Launched our revolutionary Bolo no Pote line and opened our flagship artisanal kitchen. Expanded the team with talented pastry artists.
                                    </p>
                                </div>
                                <div className="hidden md:block"></div>
                            </div>

                            {/* 2023 */}
                            <div className="relative pl-20 md:pl-0 md:grid md:grid-cols-2 md:gap-8 items-center">
                                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-gold-500 border-4 border-dark-900 transform md:-translate-x-1/2 z-10"></div>
                                <div className="hidden md:block"></div>
                                <div className="md:pl-12">
                                    <div className="text-gold-500 font-bold text-xl mb-2">2023</div>
                                    <h3 className="font-serif text-xl font-bold mb-2">Digital Transformation</h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        Introduced Luna AI assistant to enhance customer experience. Expanded our menu to 25+ unique recipes with seasonal specialties.
                                    </p>
                                </div>
                            </div>

                            {/* 2024 */}
                            <div className="relative pl-20 md:pl-0 md:grid md:grid-cols-2 md:gap-8 items-center">
                                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-gold-400 border-4 border-dark-900 transform md:-translate-x-1/2 z-10"></div>
                                <div className="md:text-right md:pr-12">
                                    <div className="text-gold-400 font-bold text-xl mb-2">2024 & Beyond</div>
                                    <h3 className="font-serif text-xl font-bold mb-2">Present Day</h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        Serving customers across the region with 150+ cakes created. Continuing our commitment to artisanal quality, innovation, and personalized service.
                                    </p>
                                </div>
                                <div className="hidden md:block"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Our Team */}
            <div className="py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-gold-400/10 text-gold-400 rounded-full text-sm font-semibold mb-6 tracking-wider">
                            THE PEOPLE
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Meet Our Team</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">Passionate artisans dedicated to creating unforgettable sweet experiences</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Team Member 1 */}
                        <div className="group">
                            <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 text-center hover:border-gold-400/50 hover:transform hover:-translate-y-2 transition-all duration-300">
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-dark-900 font-serif text-3xl font-bold">
                                    A
                                </div>
                                <h3 className="font-serif text-xl font-bold mb-1">Andrea</h3>
                                <p className="text-gold-400 text-sm mb-4 uppercase tracking-wider">Founder & Head Chef</p>
                                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                    Former Le Cordon Bleu pastry chef with 15+ years mastering artisanal cake design. The creative heart behind every masterpiece.
                                </p>
                                <div className="flex justify-center gap-3">
                                    <a href="#" className="w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 flex items-center justify-center transition-colors">
                                        <Icons.LinkedIn />
                                    </a>
                                    <a href="#" className="w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 flex items-center justify-center transition-colors">
                                        <Icons.Instagram />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Team Member 2 */}
                        <div className="group">
                            <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 text-center hover:border-gold-400/50 hover:transform hover:-translate-y-2 transition-all duration-300">
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-dark-900 font-serif text-3xl font-bold">
                                    AC
                                </div>
                                <h3 className="font-serif text-xl font-bold mb-1">Ana Costa</h3>
                                <p className="text-gold-400 text-sm mb-4 uppercase tracking-wider">Creative Director</p>
                                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                    Pioneered breakthrough techniques in cake decoration. Transforms visions into edible works of art with precision and creativity.
                                </p>
                                <div className="flex justify-center gap-3">
                                    <a href="#" className="w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 flex items-center justify-center transition-colors">
                                        <Icons.LinkedIn />
                                    </a>
                                    <a href="#" className="w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 flex items-center justify-center transition-colors">
                                        <Icons.Instagram />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Team Member 3 */}
                        <div className="group">
                            <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 text-center hover:border-gold-400/50 hover:transform hover:-translate-y-2 transition-all duration-300">
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-dark-900 font-serif text-3xl font-bold">
                                    CM
                                </div>
                                <h3 className="font-serif text-xl font-bold mb-1">Carlos Mendes</h3>
                                <p className="text-gold-400 text-sm mb-4 uppercase tracking-wider">Operations Manager</p>
                                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                    Ensures every order is perfect and on time. Expert in scaling artisanal operations while maintaining quality and customer care.
                                </p>
                                <div className="flex justify-center gap-3">
                                    <a href="#" className="w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 flex items-center justify-center transition-colors">
                                        <Icons.LinkedIn />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Team Member 4 - Luna AI */}
                        <div className="group">
                            <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 text-center hover:border-gold-400/50 hover:transform hover:-translate-y-2 transition-all duration-300">
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                                    <Icons.MessageCircle className="w-10 h-10 text-white" />
                                </div>
                                <h3 className="font-serif text-xl font-bold mb-1">Luna AI</h3>
                                <p className="text-gold-400 text-sm mb-4 uppercase tracking-wider">Customer Experience</p>
                                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                    Our intelligent assistant helps customers find the perfect cake with personalized recommendations, available 24/7.
                                </p>
                                <div className="flex justify-center gap-3">
                                    <a href="#" className="w-8 h-8 rounded-full bg-dark-700 hover:bg-purple-500 flex items-center justify-center transition-colors">
                                        <Icons.MessageCircle className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Our Values */}
            <div className="py-24 bg-dark-800/30">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-gold-400/10 text-gold-400 rounded-full text-sm font-semibold mb-6 tracking-wider">
                            WHAT WE STAND FOR
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold">Our Core Values</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Quality */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-8 text-center hover:border-gold-400/50 transition-all group">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-400/20 to-gold-400/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Icons.Star />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">Premium Quality</h3>
                            <p className="text-gray-300 leading-relaxed">
                                We source only the finest ingredients – from Belgian chocolate to organic butter. Every element is carefully selected to ensure exceptional taste and texture.
                            </p>
                        </div>

                        {/* Passion */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-8 text-center hover:border-gold-400/50 transition-all group">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-400/20 to-gold-400/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Icons.Heart className="text-gold-400" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">Crafted with Love</h3>
                            <p className="text-gray-300 leading-relaxed">
                                "Com Amor" isn't just in our name – it's in everything we do. Each cake is handcrafted with genuine care and passion, making every creation unique.
                            </p>
                        </div>

                        {/* Innovation */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-8 text-center hover:border-gold-400/50 transition-all group">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-400/20 to-gold-400/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Icons.Lightbulb className="text-gold-400" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">Innovation</h3>
                            <p className="text-gray-300 leading-relaxed">
                                We constantly push boundaries – from our AI-powered assistant Luna to our creative flavor combinations. Tradition meets modern excellence.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-gold-400/10 text-gold-400 rounded-full text-sm font-semibold mb-6 tracking-wider">
                            TESTIMONIALS
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">What Our Customers Say</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-8 hover:border-gold-400/40 transition-all">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => <Icons.Star key={i} />)}
                            </div>
                            <p className="text-gray-300 leading-relaxed mb-6 italic">
                                "The Naked Cake for my daughter's birthday was absolutely stunning! Not only did it look incredible, but the taste was divine. Everyone asked where I got it!"
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400 font-bold">
                                    MR
                                </div>
                                <div>
                                    <div className="font-semibold">Maria Rodrigues</div>
                                    <div className="text-gray-400 text-sm">Birthday Celebration</div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-8 hover:border-gold-400/40 transition-all">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => <Icons.Star key={i} />)}
                            </div>
                            <p className="text-gray-300 leading-relaxed mb-6 italic">
                                "I ordered the Bolo no Pote as party favors for my wedding. They were a massive hit! The personalization and quality exceeded all expectations."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400 font-bold">
                                    JS
                                </div>
                                <div>
                                    <div className="font-semibold">João Santos</div>
                                    <div className="text-gray-400 text-sm">Wedding Event</div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-8 hover:border-gold-400/40 transition-all">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => <Icons.Star key={i} />)}
                            </div>
                            <p className="text-gray-300 leading-relaxed mb-6 italic">
                                "Luna helped me choose the perfect cake for my anniversary! The AI recommendations were spot on, and the cake was a masterpiece. Highly recommend!"
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-400 font-bold">
                                    CF
                                </div>
                                <div>
                                    <div className="font-semibold">Carla Ferreira</div>
                                    <div className="text-gray-400 text-sm">Anniversary</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-24 bg-gradient-to-b from-dark-800/50 to-dark-900">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Ready to Create Sweet Memories?</h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                        Let us be part of your special moments. Whether it's a birthday, wedding, or just because — every celebration deserves something extraordinary.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={onViewMenu}
                            className="bg-gold-500 text-dark-900 px-10 py-4 rounded-full font-semibold hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/20 text-lg"
                        >
                            Browse Our Menu
                        </button>
                        <button
                            onClick={() => onNavigate('contact')}
                            className="bg-transparent text-white border-2 border-gold-400 px-10 py-4 rounded-full font-semibold hover:bg-gold-400/10 transition-all text-lg"
                        >
                            Contact Us
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
