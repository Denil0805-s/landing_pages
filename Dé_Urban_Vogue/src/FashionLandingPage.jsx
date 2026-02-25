import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Truck, Sparkles, ShieldCheck, Heart, Star, Instagram, Facebook, Twitter, Ruler, Leaf } from "lucide-react";

const testimonials = [
    {
        name: "Aarav Mehta",
        role: "Fashion Blogger",
        img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80",
        text: "Outstanding quality and modern designs. Dé Urban Vogue is my go-to brand."
    },
    {
        name: "Sophia Lee",
        role: "Stylist",
        img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=80",
        text: "The fit, fabric, and delivery experience were all top-notch."
    },
    {
        name: "Rahul Verma",
        role: "Entrepreneur",
        img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
        text: "Minimal designs that actually feel premium. Highly recommended."
    }
];

export default function FashionLandingPage() {
    return (
        <div className="min-h-screen bg-white text-gray-900">

            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-sm">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                    <h1 className="text-2xl font-bold tracking-tight">Dé Urban Vogue</h1>
                    <nav className="hidden md:flex gap-8 text-sm font-medium">
                        <a href="#collections">Collections</a>
                        <a href="#features">Why Us</a>
                        <a href="#story">Our Story</a>
                        <a href="#testimonials">Reviews</a>
                    </nav>
                    <Button className="rounded-full">Shop Now</Button>
                </div>
            </header>

            {/* Hero */}
            <section className="relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1600&q=80" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
                <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative max-w-7xl mx-auto px-6 py-36 text-white">
                    <span className="inline-block mb-6 rounded-full bg-white/20 px-4 py-1 text-sm backdrop-blur">New 2026 Collection</span>
                    <h2 className="text-5xl md:text-7xl font-extrabold">Modern Fashion<br />Timeless Style</h2>
                    <p className="mt-6 max-w-xl text-lg text-white/90">Designed for everyday confidence and comfort.</p>
                    <div className="mt-10 flex gap-4">
                        <Button size="lg" className="rounded-full">Shop Collection</Button>
                        <Button size="lg" variant="outline" className="rounded-full text-white border-white">Lookbook</Button>
                    </div>
                </motion.div>
            </section>

            {/* Features */}
            <section id="features" className="py-24">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
                    {[{ icon: <Sparkles />, title: "Premium Fabric" }, { icon: <Truck />, title: "Fast Delivery" }, { icon: <ShieldCheck />, title: "Secure Checkout" }, { icon: <Leaf />, title: "Sustainable" }].map((f, i) => (
                        <motion.div key={i} whileHover={{ y: -6 }}>
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-black text-white">{f.icon}</div>
                            <h4 className="font-semibold">{f.title}</h4>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Collections / Products */}
            <section id="collections" className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <h3 className="text-4xl font-bold text-center">Best Sellers</h3>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[{ name: "Premium T‑Shirt", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80" }, { name: "Stylish Jacket", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80" }, { name: "Elegant Dress", img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80" }, { name: "Casual Hoodie", img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=800&q=80" }].map((p, i) => (
                            <motion.div key={i} whileHover={{ y: -6 }}>
                                <Card className="rounded-2xl overflow-hidden group">
                                    <div className="relative">
                                        <img src={p.img} className="h-64 w-full object-cover group-hover:scale-105 transition" />
                                        <Heart className="absolute top-4 right-4 h-4 w-4 text-white" />
                                    </div>
                                    <CardContent className="p-4">
                                        <h4 className="font-semibold">{p.name}</h4>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="font-bold">₹2,499</span>
                                            <Button size="sm" variant="outline">Buy</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Size Guide */}
            <section className="py-24">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <Ruler className="mx-auto mb-4" />
                    <h3 className="text-4xl font-bold">Perfect Fit Guarantee</h3>
                    <p className="mt-4 text-gray-600">Easy size guide and hassle‑free returns for the perfect fit.</p>
                </div>
            </section>

            {/* Brand Story */}
            <section id="story" className="py-24 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80" className="rounded-2xl" />
                    <div>
                        <h3 className="text-4xl font-bold">Our Story</h3>
                        <p className="mt-6 text-gray-600">Dé Urban Vogue was built for people who value minimal design, comfort, and sustainability. Every piece is thoughtfully crafted.</p>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <h3 className="text-4xl font-bold text-center">Customer Love</h3>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t, i) => (
                            <Card key={i} className="p-6 text-center rounded-2xl">
                                <img src={t.img} className="mx-auto h-16 w-16 rounded-full" />
                                <div className="mt-4 flex justify-center gap-1">{[1, 2, 3, 4, 5].map(s => <Star key={s} className="h-4 w-4 fill-black" />)}</div>
                                <p className="mt-4 text-gray-600">“{t.text}”</p>
                                <p className="mt-4 font-semibold">{t.name}</p>
                                <p className="text-sm text-gray-500">{t.role}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-24 bg-black text-white">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <h3 className="text-4xl font-bold">Join Our Style Club</h3>
                    <p className="mt-4 text-white/70">Exclusive drops, offers & fashion tips.</p>
                    <div className="mt-8 flex max-w-md mx-auto gap-2">
                        <input placeholder="Email address" className="flex-1 rounded-full px-4 text-black" />
                        <Button className="rounded-full">Subscribe</Button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-white py-16">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
                    <div><h4 className="text-xl font-bold">Dé Urban Vogue</h4><p className="mt-4 text-white/70">Modern fashion for everyday confidence.</p></div>
                    <div><h5 className="font-semibold mb-3">Shop</h5><ul className="space-y-2 text-white/70"><li>Men</li><li>Women</li><li>Accessories</li></ul></div>
                    <div><h5 className="font-semibold mb-3">Support</h5><ul className="space-y-2 text-white/70"><li>FAQs</li><li>Returns</li><li>Shipping</li></ul></div>
                    <div><h5 className="font-semibold mb-3">Follow</h5><div className="flex gap-4"><Instagram /><Facebook /><Twitter /></div></div>
                </div>
                <p className="mt-10 text-center text-sm text-white/50">© {new Date().getFullYear()} Dé Urban Vogue</p>
            </footer>

        </div>
    );
}
