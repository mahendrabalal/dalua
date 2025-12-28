import React from 'react';
import { Icons } from '../ui/Icons';
import { ImageLoader } from '../ui/ImageLoader';

interface AboutUsProps {
    onViewMenu: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onViewMenu }) => {
    return (
        <section className="bg-dark-900 text-white relative overflow-hidden">
            {/* Background grid pattern */}
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)',
                backgroundSize: '50px 50px'
            }}></div>

            <div className="relative z-10">
                {/* About Us Header */}
                <div className="pt-32 pb-20 px-6 text-center">
                    <button className="absolute top-24 right-6 text-gold-400 text-sm font-semibold hover:text-white transition-colors flex items-center gap-1">
                        <span>&gt; About Us</span>
                    </button>
                    <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
                        THE <span className="text-gold-400">ARTISANAL</span> PIONEERS
                    </h1>
                    <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
                        Founded with passion and dedication, Dalua Com Amor has been at the forefront of artisanal confectionery innovation. Our mission is to make extraordinary cakes accessible and memorable for celebrations worldwide.
                    </p>
                </div>

                {/* Redefining What's Possible Section */}
                <div className="max-w-7xl mx-auto px-6 pb-24">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Column - Text and Metrics */}
                        <div>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Redefining What's Possible</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                At Dalua Com Amor, we've assembled a team of world-class pastry chefs, bakers, and flavor specialists to push the boundaries of confectionery art. Our proprietary recipes and techniques have revolutionized cake design, flavor profiles, and presentation across events from intimate gatherings to grand celebrations.
                            </p>
                            <p className="text-gray-300 leading-relaxed mb-8">
                                From our signature Naked Cakes to our innovative Bolo no Pote creations, we transform premium ingredients into edible masterpieces that delight both the eyes and the palate.
                            </p>

                            {/* Metrics */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 p-6 rounded-lg">
                                    <div className="text-gold-400 font-serif text-4xl font-bold mb-2">150+</div>
                                    <div className="text-gray-400 text-sm uppercase tracking-wider">Cakes Created</div>
                                </div>
                                <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 p-6 rounded-lg">
                                    <div className="text-gold-400 font-serif text-4xl font-bold mb-2">25+</div>
                                    <div className="text-gray-400 text-sm uppercase tracking-wider">Unique Recipes</div>
                                </div>
                                <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 p-6 rounded-lg">
                                    <div className="text-gold-400 font-serif text-4xl font-bold mb-2">98%</div>
                                    <div className="text-gray-400 text-sm uppercase tracking-wider">Customer Satisfaction</div>
                                </div>
                                <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 p-6 rounded-lg">
                                    <div className="text-gold-400 font-serif text-4xl font-bold mb-2">24/7</div>
                                    <div className="text-gray-400 text-sm uppercase tracking-wider">Order Support</div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Image */}
                        <div className="relative">
                            <div className="aspect-[4/5] rounded-lg overflow-hidden border border-gold-400/20">
                                <ImageLoader
                                    src="/images/image2.png"
                                    alt="Our Kitchen"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="mt-4 text-center">
                                <div className="text-gold-400 font-semibold uppercase tracking-wider text-sm">ARTISANAL KITCHEN</div>
                                <div className="text-gray-400 text-sm">Handcrafted with Love</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Our Team Section */}
                <div className="max-w-7xl mx-auto px-6 pb-24">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">Our Team</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Team Member 1 */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-6 text-center">
                            <h3 className="font-serif text-xl font-bold mb-2">Andrea</h3>
                            <p className="text-gold-400 text-sm mb-4 uppercase tracking-wider">Head Pastry Chef</p>
                            <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                Former pastry chef at Le Cordon Bleu with 15+ years of experience in artisanal cake design.
                            </p>
                            <a href="#" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 transition-colors">
                                <Icons.LinkedIn />
                            </a>
                        </div>

                        {/* Team Member 2 */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-6 text-center">
                            <h3 className="font-serif text-xl font-bold mb-2">Ana Costa</h3>
                            <p className="text-gold-400 text-sm mb-4 uppercase tracking-wider">Creative Director</p>
                            <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                Pioneered breakthrough techniques in cake decoration and flavor innovation at renowned bakeries.
                            </p>
                            <a href="#" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 transition-colors">
                                <Icons.LinkedIn />
                            </a>
                        </div>

                        {/* Team Member 3 */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-6 text-center">
                            <h3 className="font-serif text-xl font-bold mb-2">Carlos Mendes</h3>
                            <p className="text-gold-400 text-sm mb-4 uppercase tracking-wider">Operations Manager</p>
                            <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                Former operations lead at Sweet Dreams Bakery with expertise in scaling artisanal businesses.
                            </p>
                            <a href="#" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 transition-colors">
                                <Icons.LinkedIn />
                            </a>
                        </div>

                        {/* Team Member 4 */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-6 text-center">
                            <h3 className="font-serif text-xl font-bold mb-2">Luna AI</h3>
                            <p className="text-gold-400 text-sm mb-4 uppercase tracking-wider">Customer Experience</p>
                            <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                Our AI assistant that helps customers find the perfect cake for every special occasion with personalized recommendations.
                            </p>
                            <a href="#" className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-dark-700 hover:bg-gold-500 transition-colors">
                                <Icons.MessageCircle />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Our Journey Timeline */}
                <div className="max-w-4xl mx-auto px-6 pb-24">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">Our Journey</h2>
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-400 via-gold-300 to-gold-400"></div>

                        {/* Timeline items */}
                        <div className="space-y-12">
                            {/* 2020 */}
                            <div className="relative pl-20">
                                <div className="absolute left-4 w-8 h-8 rounded-full bg-gold-400 border-4 border-dark-900"></div>
                                <div className="text-gold-400 font-bold text-lg mb-2">2020</div>
                                <p className="text-gray-300 leading-relaxed">
                                    Founded by Andrea and Ana Costa with a vision to create extraordinary cakes that celebrate life's sweetest moments.
                                </p>
                            </div>

                            {/* 2022 */}
                            <div className="relative pl-20">
                                <div className="absolute left-4 w-8 h-8 rounded-full bg-gold-500 border-4 border-dark-900"></div>
                                <div className="text-gold-500 font-bold text-lg mb-2">2022</div>
                                <p className="text-gray-300 leading-relaxed">
                                    Launched our signature Naked Cake collection and introduced the portable Bolo no Pote line. Opened our flagship kitchen.
                                </p>
                            </div>

                            {/* 2023 */}
                            <div className="relative pl-20">
                                <div className="absolute left-4 w-8 h-8 rounded-full bg-gold-400 border-4 border-dark-900"></div>
                                <div className="text-gold-400 font-bold text-lg mb-2">2023</div>
                                <p className="text-gray-300 leading-relaxed">
                                    Expanded our menu to 25+ unique recipes. Launched Luna AI assistant to enhance customer experience and personalization.
                                </p>
                            </div>

                            {/* 2024 */}
                            <div className="relative pl-20">
                                <div className="absolute left-4 w-8 h-8 rounded-full bg-gold-500 border-4 border-dark-900"></div>
                                <div className="text-gold-500 font-bold text-lg mb-2">2024</div>
                                <p className="text-gray-300 leading-relaxed">
                                    Present day: Serving customers across the region with 150+ cakes created, maintaining our commitment to artisanal quality and innovation.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Our Values */}
                <div className="max-w-6xl mx-auto px-6 pb-24">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">Our Values</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Innovation */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-8 text-center">
                            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold-400/10 flex items-center justify-center">
                                <Icons.Lightbulb className="text-gold-400" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">Innovation</h3>
                            <p className="text-gray-300 leading-relaxed">
                                We push the boundaries of what's possible in confectionery, embracing new flavors, techniques, and designs to create memorable experiences.
                            </p>
                        </div>

                        {/* Collaboration */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-8 text-center">
                            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold-400/10 flex items-center justify-center">
                                <Icons.Users className="text-gold-400" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">Collaboration</h3>
                            <p className="text-gray-300 leading-relaxed">
                                We believe the best creations come from working closely with our customers, understanding their vision, and bringing it to life together.
                            </p>
                        </div>

                        {/* Integrity */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-8 text-center">
                            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold-400/10 flex items-center justify-center">
                                <Icons.Shield className="text-gold-400" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">Integrity</h3>
                            <p className="text-gray-300 leading-relaxed">
                                We approach our work with honesty, transparency, and a commitment to using only the finest ingredients in every creation.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Partners Section */}
                <div className="max-w-6xl mx-auto px-6 pb-24">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">Recognition & Partners</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-6 text-center hover:border-gold-400 transition-colors cursor-pointer">
                            <div className="text-gold-400 font-bold uppercase text-sm tracking-wider">Local Favorites</div>
                        </div>
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-6 text-center hover:border-gold-400 transition-colors cursor-pointer">
                            <div className="text-gold-400 font-bold uppercase text-sm tracking-wider">Artisan Awards</div>
                        </div>
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-6 text-center hover:border-gold-400 transition-colors cursor-pointer">
                            <div className="text-gold-400 font-bold uppercase text-sm tracking-wider">Community Partner</div>
                        </div>
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-lg p-6 text-center hover:border-gold-400 transition-colors cursor-pointer">
                            <div className="text-gold-400 font-bold uppercase text-sm tracking-wider">Certified Quality</div>
                        </div>
                    </div>
                </div>

                {/* Join Our Mission */}
                <div className="max-w-4xl mx-auto px-6 pb-32 text-center">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Join Our Community</h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                        We're always looking to connect with fellow cake lovers and celebrate special moments together. Explore our menu or connect with Luna to discover the perfect cake for your next celebration.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={onViewMenu}
                            className="bg-gold-500 text-dark-900 px-8 py-4 rounded-full font-semibold hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/20"
                        >
                            View Menu
                        </button>
                        <button
                            onClick={() => alert("Contact form coming soon!")}
                            className="bg-transparent text-white border-2 border-gold-400 px-8 py-4 rounded-full font-semibold hover:bg-gold-400/10 transition-all"
                        >
                            Contact Us
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
