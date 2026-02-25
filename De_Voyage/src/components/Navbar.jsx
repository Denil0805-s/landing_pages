import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Plane, Globe, Star, MapPin } from 'lucide-react';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center text-brand-dark">
                <a href="#" className={`text-2xl font-serif font-bold tracking-tighter transition-colors ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
                    Dé <span className="text-brand-gold">Voyage</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center">
                    {['Destinations', 'Experiences', 'Stories', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className={`text-sm font-medium tracking-wide hover:text-brand-gold transition-colors ${isScrolled ? 'text-gray-800' : 'text-white/90'
                                }`}
                        >
                            {item}
                        </a>
                    ))}
                    <button className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${isScrolled
                            ? 'bg-brand-dark text-white hover:bg-brand-gold'
                            : 'bg-white text-brand-dark hover:bg-brand-gold hover:text-white'
                        }`}>
                        Book Now
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-brand-gold"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} className={isScrolled ? 'text-brand-dark' : 'text-white'} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-white shadow-xl py-8 md:hidden flex flex-col items-center space-y-6"
                    >
                        {['Destinations', 'Experiences', 'Stories', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-lg font-medium text-gray-800 hover:text-brand-gold"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                        <button className="px-8 py-3 bg-brand-dark text-white rounded-full hover:bg-brand-gold transition-colors">
                            Book Your Trip
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
