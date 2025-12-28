import React, { useState } from 'react';
import { Icons } from '../ui/Icons';

interface ContactPageProps {
    onViewMenu: () => void;
    onNavigate: (page: string) => void;
}

interface FormData {
    name: string;
    email: string;
    phone: string;
    eventType: string;
    eventDate: string;
    guestCount: string;
    message: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onViewMenu, onNavigate }) => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        guestCount: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [activeTab, setActiveTab] = useState<'inquiry' | 'order'>('inquiry');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({
            name: '',
            email: '',
            phone: '',
            eventType: '',
            eventDate: '',
            guestCount: '',
            message: ''
        });

        // Reset success message after 5 seconds
        setTimeout(() => setSubmitSuccess(false), 5000);
    };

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

                <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
                        <button onClick={() => onNavigate('home')} className="hover:text-gold-400 transition-colors">Home</button>
                        <span>/</span>
                        <span className="text-gold-400">Contact Us</span>
                    </div>

                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-2 bg-gold-400/10 text-gold-400 rounded-full text-sm font-semibold mb-6 tracking-wider">
                            GET IN TOUCH
                        </span>
                        <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight">
                            Let's Create Something <span className="text-gold-400">Beautiful</span>
                        </h1>
                        <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
                            Have a special occasion in mind? We'd love to hear about it! Reach out to us and let's create the perfect cake for your celebration.
                        </p>
                    </div>
                </div>
            </div>

            {/* Contact Info Cards */}
            <div className="max-w-6xl mx-auto px-6 -mt-4 mb-16">
                <div className="grid md:grid-cols-3 gap-6">
                    {/* WhatsApp */}
                    <a
                        href="https://wa.me/5511999999999"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 hover:border-gold-400/50 hover:bg-dark-800/70 transition-all text-center"
                    >
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Icons.Phone className="text-green-400 w-7 h-7" />
                        </div>
                        <h3 className="font-serif text-xl font-bold mb-2">WhatsApp</h3>
                        <p className="text-gold-400 font-medium mb-2">+55 (11) 99999-9999</p>
                        <p className="text-gray-400 text-sm">Available Mon-Sat, 9am-6pm</p>
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:contato@daluacomamor.com"
                        className="group bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 hover:border-gold-400/50 hover:bg-dark-800/70 transition-all text-center"
                    >
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-400/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Icons.Mail className="text-gold-400 w-7 h-7" />
                        </div>
                        <h3 className="font-serif text-xl font-bold mb-2">Email</h3>
                        <p className="text-gold-400 font-medium mb-2">contato@daluacomamor.com</p>
                        <p className="text-gray-400 text-sm">We respond within 24 hours</p>
                    </a>

                    {/* Location */}
                    <div className="group bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6 hover:border-gold-400/50 hover:bg-dark-800/70 transition-all text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-400/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Icons.MapPin className="text-gold-400 w-7 h-7" />
                        </div>
                        <h3 className="font-serif text-xl font-bold mb-2">Location</h3>
                        <p className="text-gold-400 font-medium mb-2">Porto Norte Shopping</p>
                        <p className="text-gray-400 text-sm">Delivery available citywide</p>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-6xl mx-auto px-6 pb-24">
                <div className="grid lg:grid-cols-5 gap-12">
                    {/* Contact Form */}
                    <div className="lg:col-span-3">
                        {/* Tab Switcher */}
                        <div className="flex gap-2 mb-8 bg-dark-800/50 p-2 rounded-full">
                            <button
                                onClick={() => setActiveTab('inquiry')}
                                className={`flex-1 py-3 px-6 rounded-full font-medium transition-all ${activeTab === 'inquiry'
                                    ? 'bg-gold-500 text-dark-900'
                                    : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                General Inquiry
                            </button>
                            <button
                                onClick={() => setActiveTab('order')}
                                className={`flex-1 py-3 px-6 rounded-full font-medium transition-all ${activeTab === 'order'
                                    ? 'bg-gold-500 text-dark-900'
                                    : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                Custom Order
                            </button>
                        </div>

                        {submitSuccess && (
                            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3">
                                <Icons.CheckCircle className="text-green-400 w-6 h-6" />
                                <p className="text-green-400">Thank you! Your message has been sent successfully. We'll get back to you soon!</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-8">
                            <h2 className="font-serif text-2xl font-bold mb-6">
                                {activeTab === 'inquiry' ? 'Send Us a Message' : 'Request a Custom Order'}
                            </h2>

                            <div className="grid md:grid-cols-2 gap-6 mb-6">
                                {/* Name */}
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Full Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full bg-dark-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-gold-400 focus:outline-none transition-colors"
                                        placeholder="Your name"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full bg-dark-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-gold-400 focus:outline-none transition-colors"
                                        placeholder="your@email.com"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full bg-dark-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-gold-400 focus:outline-none transition-colors"
                                        placeholder="+55 (11) 99999-9999"
                                    />
                                </div>

                                {activeTab === 'order' && (
                                    <>
                                        {/* Event Type */}
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">Event Type *</label>
                                            <select
                                                name="eventType"
                                                value={formData.eventType}
                                                onChange={handleInputChange}
                                                required={activeTab === 'order'}
                                                className="w-full bg-dark-700/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold-400 focus:outline-none transition-colors"
                                            >
                                                <option value="">Select event type</option>
                                                <option value="birthday">Birthday</option>
                                                <option value="wedding">Wedding</option>
                                                <option value="anniversary">Anniversary</option>
                                                <option value="baby-shower">Baby Shower</option>
                                                <option value="corporate">Corporate Event</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>

                                        {/* Event Date */}
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">Event Date *</label>
                                            <input
                                                type="date"
                                                name="eventDate"
                                                value={formData.eventDate}
                                                onChange={handleInputChange}
                                                required={activeTab === 'order'}
                                                min={new Date().toISOString().split('T')[0]}
                                                className="w-full bg-dark-700/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold-400 focus:outline-none transition-colors"
                                            />
                                        </div>

                                        {/* Guest Count */}
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-2">Number of Guests</label>
                                            <select
                                                name="guestCount"
                                                value={formData.guestCount}
                                                onChange={handleInputChange}
                                                className="w-full bg-dark-700/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold-400 focus:outline-none transition-colors"
                                            >
                                                <option value="">Select guest count</option>
                                                <option value="1-10">1-10 guests</option>
                                                <option value="11-25">11-25 guests</option>
                                                <option value="26-50">26-50 guests</option>
                                                <option value="51-100">51-100 guests</option>
                                                <option value="100+">More than 100</option>
                                            </select>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Message */}
                            <div className="mb-6">
                                <label className="block text-sm text-gray-400 mb-2">
                                    {activeTab === 'inquiry' ? 'Your Message *' : 'Tell us about your dream cake *'}
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows={5}
                                    className="w-full bg-dark-700/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-gold-400 focus:outline-none transition-colors resize-none"
                                    placeholder={activeTab === 'inquiry'
                                        ? "How can we help you?"
                                        : "Describe your ideal cake - flavors, design, theme, any special requirements..."
                                    }
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full bg-gold-500 text-dark-900 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${isSubmitting
                                    ? 'opacity-70 cursor-not-allowed'
                                    : 'hover:bg-gold-400 shadow-lg shadow-gold-500/20'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin"></div>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Icons.Send />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Quick Order Info */}
                        <div className="bg-gradient-to-br from-gold-400/10 to-transparent border border-gold-400/20 rounded-2xl p-6">
                            <h3 className="font-serif text-xl font-bold mb-4">Quick Order</h3>
                            <p className="text-gray-300 mb-6">
                                Need a cake quickly? Contact us via WhatsApp for faster response and order placement.
                            </p>
                            <a
                                href="https://wa.me/5511999999999?text=Hi!%20I'd%20like%20to%20place%20an%20order"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-400 transition-all"
                            >
                                <Icons.Phone className="w-5 h-5" />
                                Order via WhatsApp
                            </a>
                        </div>

                        {/* Business Hours */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6">
                            <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2">
                                <Icons.Clock className="text-gold-400" />
                                Business Hours
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between text-gray-300">
                                    <span>Monday - Friday</span>
                                    <span className="text-gold-400">9:00 AM - 6:00 PM</span>
                                </div>
                                <div className="flex justify-between text-gray-300">
                                    <span>Saturday</span>
                                    <span className="text-gold-400">9:00 AM - 4:00 PM</span>
                                </div>
                                <div className="flex justify-between text-gray-300">
                                    <span>Sunday</span>
                                    <span className="text-gray-500">Closed</span>
                                </div>
                            </div>
                            <div className="mt-4 p-3 bg-gold-400/10 rounded-lg text-sm text-gold-400">
                                ⚡ Orders require at least 24h notice
                            </div>
                        </div>

                        {/* Delivery Info */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6">
                            <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2">
                                <Icons.Truck className="text-gold-400" />
                                Delivery Information
                            </h3>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-start gap-2">
                                    <Icons.Check className="text-gold-400 mt-1 flex-shrink-0" />
                                    <span>Same-day delivery available for orders placed before 10am</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Icons.Check className="text-gold-400 mt-1 flex-shrink-0" />
                                    <span>Free delivery within 10km radius</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Icons.Check className="text-gold-400 mt-1 flex-shrink-0" />
                                    <span>Careful packaging to ensure perfect arrival</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Icons.Check className="text-gold-400 mt-1 flex-shrink-0" />
                                    <span>Pickup option available at our kitchen</span>
                                </li>
                            </ul>
                        </div>

                        {/* Social Media */}
                        <div className="bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl p-6">
                            <h3 className="font-serif text-xl font-bold mb-4">Follow Us</h3>
                            <p className="text-gray-400 text-sm mb-4">
                                Stay updated with our latest creations and behind-the-scenes moments!
                            </p>
                            <div className="flex gap-3">
                                <a
                                    href="#"
                                    className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center hover:scale-110 transition-transform"
                                >
                                    <Icons.Instagram />
                                </a>
                                <a
                                    href="#"
                                    className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center hover:scale-110 transition-transform"
                                >
                                    <Icons.Facebook />
                                </a>
                                <a
                                    href="#"
                                    className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center hover:scale-110 transition-transform"
                                >
                                    <Icons.Phone />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="py-24 bg-dark-800/30">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-gold-400/10 text-gold-400 rounded-full text-sm font-semibold mb-6 tracking-wider">
                            FAQ
                        </span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
                    </div>

                    <div className="space-y-4">
                        <details className="group bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-xl overflow-hidden">
                            <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-dark-700/50 transition-colors">
                                <span className="font-semibold">How far in advance should I place my order?</span>
                                <Icons.ChevronDown className="text-gold-400 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-6 pb-6 text-gray-300">
                                We recommend placing orders at least 48 hours in advance for standard cakes, and 1-2 weeks for custom or elaborate designs. For wedding cakes, we suggest booking at least 1 month ahead.
                            </div>
                        </details>

                        <details className="group bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-xl overflow-hidden">
                            <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-dark-700/50 transition-colors">
                                <span className="font-semibold">Do you accommodate dietary restrictions?</span>
                                <Icons.ChevronDown className="text-gold-400 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-6 pb-6 text-gray-300">
                                Yes! We offer options for various dietary needs including gluten-free, egg-free, and lactose-free cakes. Please let us know your requirements when placing your order.
                            </div>
                        </details>

                        <details className="group bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-xl overflow-hidden">
                            <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-dark-700/50 transition-colors">
                                <span className="font-semibold">What payment methods do you accept?</span>
                                <Icons.ChevronDown className="text-gold-400 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-6 pb-6 text-gray-300">
                                We accept Pix, bank transfer, credit/debit cards, and cash. A 50% deposit is required to confirm your order, with the remaining balance due upon delivery.
                            </div>
                        </details>

                        <details className="group bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-xl overflow-hidden">
                            <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-dark-700/50 transition-colors">
                                <span className="font-semibold">Can I customize my cake design?</span>
                                <Icons.ChevronDown className="text-gold-400 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-6 pb-6 text-gray-300">
                                Absolutely! We love bringing your vision to life. Share your ideas, inspiration photos, or theme, and our team will work with you to create a unique design. You can also chat with Luna AI for personalized recommendations!
                            </div>
                        </details>

                        <details className="group bg-dark-800/50 backdrop-blur-sm border border-gold-400/20 rounded-xl overflow-hidden">
                            <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-dark-700/50 transition-colors">
                                <span className="font-semibold">What is your cancellation policy?</span>
                                <Icons.ChevronDown className="text-gold-400 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="px-6 pb-6 text-gray-300">
                                Cancellations made 72 hours or more before the scheduled delivery receive a full refund. Cancellations within 72 hours may forfeit the deposit due to preparation costs. Please contact us as soon as possible if you need to make changes.
                            </div>
                        </details>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-24 bg-gradient-to-b from-dark-800/50 to-dark-900">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Not Sure Where to Start?</h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                        Explore our menu for inspiration or chat with Luna — our AI assistant can help you find the perfect cake for any occasion!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={onViewMenu}
                            className="bg-gold-500 text-dark-900 px-10 py-4 rounded-full font-semibold hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/20 text-lg"
                        >
                            Browse Our Menu
                        </button>
                        <button
                            onClick={() => onNavigate('home')}
                            className="bg-transparent text-white border-2 border-gold-400 px-10 py-4 rounded-full font-semibold hover:bg-gold-400/10 transition-all text-lg"
                        >
                            Back to Home
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
