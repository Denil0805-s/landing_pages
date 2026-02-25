import { motion } from 'framer-motion';
import { Plane, Star, ShieldCheck, Gem } from 'lucide-react';

const services = [
    {
        icon: <Plane size={32} />,
        title: 'Private Aviation',
        desc: 'Skip the lines. Arrive in style with our network of private charters tailored to your schedule.',
    },
    {
        icon: <Gem size={32} />,
        title: 'VIP Access',
        desc: 'Unlock specific events, private viewings, and off-market properties unavailable to the public.',
    },
    {
        icon: <ShieldCheck size={32} />,
        title: 'Seamless Security',
        desc: 'Your safety is paramount. We provide discreet security details and vetted transportation globally.',
    },
    {
        icon: <Star size={32} />,
        title: '24/7 Concierge',
        desc: 'From last-minute reservations to emergency changes, our dedicated team is always one call away.',
    },
];

export default function Services() {
    return (
        <section id="experiences" className="py-24 bg-brand-dark text-white relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-brand-gold uppercase tracking-widest text-sm font-semibold"
                    >
                        Why Choose Dé
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-5xl font-serif mt-4 mb-6"
                    >
                        Beyond <span className="italic text-brand-gold">Expectations</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="text-gray-400 text-lg font-light"
                    >
                        We don’t just plan trips; we orchestrate experiences. Our standard is perfection, and our commitment is to your absolute comfort.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + 0.4 }}
                            className="p-8 border border-white/10 rounded-2xl hover:bg-white/5 transition-all duration-300 group hover:-translate-y-2"
                        >
                            <div className="w-16 h-16 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-serif font-medium mb-4">{service.title}</h3>
                            <p className="text-gray-400 font-light leading-relaxed group-hover:text-gray-300 transition-colors">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
