import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

const destinations = [
    {
        id: 1,
        name: 'Santorini, Greece',
        desc: 'Sunset horizons from private infinity pools.',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2000&auto=format&fit=crop',
        price: 'From $5,200',
    },
    {
        id: 2,
        name: 'Kyoto, Japan',
        desc: 'Ancient traditions meet modern luxury.',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000&auto=format&fit=crop',
        price: 'From $4,800',
    },
    {
        id: 3,
        name: 'Amalfi Coast, Italy',
        desc: 'Dramatic cliffs and azure waters.',
        image: 'https://images.unsplash.com/photo-1633321088355-d0f8c1eaad4b?q=80&w=2000&auto=format&fit=crop',
        price: 'From $6,500',
    },
];

export default function Destinations() {
    return (
        <section id="destinations" className="py-24 bg-brand-light">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="mb-8 md:mb-0"
                    >
                        <span className="text-brand-gold uppercase tracking-widest text-sm font-semibold">Exquisite Locations</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mt-4">Curated <span className="italic text-brand-gold">Escapes</span></h2>
                    </motion.div>

                    <motion.button
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-2 text-brand-dark font-medium hover:text-brand-gold transition-colors group"
                    >
                        View All Destinations <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinations.map((dest, index) => (
                        <motion.div
                            key={dest.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="group relative h-[500px] overflow-hidden rounded-2xl cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
                            <img
                                src={dest.image}
                                alt={dest.name}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            <div className="absolute bottom-0 left-0 w-full p-8 z-20 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <div className="flex items-center gap-2 mb-2 text-brand-gold text-sm font-medium uppercase tracking-wide">
                                    <MapPin size={16} /> <span>{dest.name}</span>
                                </div>
                                <h3 className="text-3xl font-serif mb-2">{dest.name.split(',')[0]}</h3>
                                <p className="text-white/80 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                                    {dest.desc}
                                </p>
                                <div className="flex justify-between items-center border-t border-white/20 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                    <span className="text-lg font-light">{dest.price}</span>
                                    <span className="text-sm underline cursor-pointer hover:text-brand-gold">Details</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
