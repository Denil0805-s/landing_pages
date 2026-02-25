import { Facebook, Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-brand-dark text-white py-16 border-t border-white/10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <a href="#" className="text-3xl font-serif font-bold tracking-tighter text-white mb-6 block">
                        Dé <span className="text-brand-gold">Voyage</span>
                    </a>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        Crafting the world's most exclusive journeys for the modern explorer. Redefining luxury travel, one destination at a time.
                    </p>
                    <div className="flex space-x-4">
                        <Instagram size={20} className="hover:text-brand-gold cursor-pointer transition-colors" />
                        <Twitter size={20} className="hover:text-brand-gold cursor-pointer transition-colors" />
                        <Linkedin size={20} className="hover:text-brand-gold cursor-pointer transition-colors" />
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-serif mb-6 text-brand-gold">Company</h4>
                    <ul className="space-y-4 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-serif mb-6 text-brand-gold">Experiences</h4>
                    <ul className="space-y-4 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">Private Villas</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Yacht Charters</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Jet Expeditions</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Culinary Tours</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-serif mb-6 text-brand-gold">Newsletter</h4>
                    <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive offers and travel inspiration.</p>
                    <div className="flex relative">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="bg-white/5 border border-white/10 rounded-full py-3 px-6 w-full text-sm focus:outline-none focus:border-brand-gold text-white placeholder-gray-600"
                        />
                        <button className="absolute right-1 top-1 bg-brand-gold text-brand-dark p-2 rounded-full hover:bg-white transition-colors">
                            <Mail size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/5 mt-16 pt-8 text-center text-gray-500 text-xs">
                &copy; {new Date().getFullYear()} Dé Voyage. All rights reserved. Designed with precision.
            </div>
        </footer>
    );
}
