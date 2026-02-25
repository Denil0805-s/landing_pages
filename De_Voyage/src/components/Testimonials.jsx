import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        text: "The most seamless travel experience I've ever had. Dé Voyage anticipated our every need before we even knew we had one.",
        author: "Elena Vasquez",
        role: "CEO, TechFlow",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
        text: "From the private jet to the villa in Tuscany, everything was exquisite. They truly define luxury.",
        author: "Marcus Chen",
        role: "Architect",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-brand-sand relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif text-brand-dark mb-4">Unforgettable <span className="text-brand-gold italic">Moments</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative"
                        >
                            <Quote className="text-brand-gold/20 absolute top-6 left-6" size={64} />
                            <p className="text-gray-600 italic text-lg mb-8 relative z-10 font-light leading-relaxed">"{t.text}"</p>

                            <div className="flex items-center gap-4">
                                <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full object-cover grayscale opacity-80" />
                                <div>
                                    <h4 className="font-serif font-bold text-brand-dark">{t.author}</h4>
                                    <span className="text-xs uppercase tracking-wide text-gray-400">{t.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
