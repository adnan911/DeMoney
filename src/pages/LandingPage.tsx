
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Shield, Zap, Globe, ArrowRight, Menu, X, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

export default function LandingPage() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    return (
        <div className="min-h-screen text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
            {/* Background Ambience */}
            <div className="fixed inset-0 z-[-1] pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] mix-blend-screen" />
            </div>

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                            D
                        </div>
                        <span className="text-xl font-heading font-bold tracking-tight">DeMoney</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
                        <a href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How it Works</a>
                        <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Testimonials</a>
                        <Link to="/app" className="text-sm font-medium hover:text-primary transition-colors">Payroll Splitter</Link>
                        <Link to="/app">
                            <Button variant="glass" size="sm">Log In</Button>
                        </Link>
                        <Link to="/app">
                            <Button size="sm">Get Started</Button>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 animate-in slide-in-from-top-4">
                        <a href="#features" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
                        <a href="#how-it-works" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>How it Works</a>
                        <a href="#testimonials" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</a>
                        <Link to="/app" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Payroll Splitter</Link>
                        <div className="flex gap-4 mt-4">
                            <Link to="/app" className="w-full">
                                <Button variant="outline" className="w-full">Log In</Button>
                            </Link>
                            <Link to="/app" className="w-full">
                                <Button className="w-full">Get Started</Button>
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                    >
                        <motion.div variants={fadeInUp} className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                            <span className="text-sm text-secondary font-medium tracking-wide uppercase">The Future of Finance</span>
                        </motion.div>

                        <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-heading font-bold mb-8 leading-tight">
                            Your Next-Gen Financial <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">Experience</span>
                        </motion.h1>

                        <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                            DeMoney brings you fast, secure, and transparent financial tools wrapped in a premium experience tailored for the modern era.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button size="lg" className="w-full sm:w-auto text-lg h-14">
                                Get Started <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button variant="glass" size="lg" className="w-full sm:w-auto text-lg h-14">
                                How It Works
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Why Choose DeMoney?</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            We engineered a system that feels as good as it performs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Zap className="h-8 w-8 text-secondary" />,
                                title: "Lightning Fast",
                                desc: "Transactions settle in seconds, not days. Experience real-time financial fluidity."
                            },
                            {
                                icon: <Shield className="h-8 w-8 text-secondary" />,
                                title: "Bank-Grade Security",
                                desc: "Your assets are protected by top-tier encryption and decentralized verification."
                            },
                            {
                                icon: <Globe className="h-8 w-8 text-secondary" />,
                                title: "Global Access",
                                desc: "Send and receive funds from anywhere in the world with zero friction."
                            }
                        ].map((feature, i) => (
                            <GlassCard key={i} className="flex flex-col items-start gap-4 hover:border-primary/50">
                                <div className="p-3 rounded-lg bg-primary/10 border border-primary/10">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {feature.desc}
                                </p>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="py-24 px-6 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Trusted by Early Adopters</h2>
                            <p className="text-muted-foreground text-lg">Don't just take our word for it.</p>
                        </div>
                        <Button variant="link" className="text-secondary p-0 h-auto">View all stories &rarr;</Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                quote: "The interface is absolutely stunning. I've never actually enjoyed managing my finances until now.",
                                author: "Elena R.",
                                role: "Freelance Designer"
                            },
                            {
                                quote: "DeMoney is what happens when you prioritize both aesthetics and robust security. A game changer.",
                                author: "Marcus T.",
                                role: "Crypto Analyst"
                            },
                            {
                                quote: "Incredibly intuitive. The glassmorphism design isn't just pretty, it adds real depth to the UX.",
                                author: "Sarah J.",
                                role: "Product Manager"
                            }
                        ].map((t, i) => (
                            <GlassCard key={i} variant="orange" className="backdrop-blur-xl">
                                <p className="text-lg font-medium italic mb-6">"{t.quote}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
                                        {t.author[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold">{t.author}</div>
                                        <div className="text-sm text-white/60">{t.role}</div>
                                    </div>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6">
                <div className="max-w-5xl mx-auto">
                    <GlassCard className="relative overflow-hidden text-center py-16 md:py-24 border-primary/30">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent pointer-events-none" />
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Ready to Experience the Future?</h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
                                Join thousands of users who have already switched to a clearer, faster, and more beautiful financial life.
                            </p>
                            <Button size="lg" className="h-14 px-10 text-lg shadow-xl shadow-primary/20">
                                Start Your Journey Now
                            </Button>
                        </div>
                    </GlassCard>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/5 bg-black/20 backdrop-blur-lg pt-16 pb-8 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
                        <div className="col-span-2 md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-xs font-bold text-white">D</div>
                                <span className="font-heading font-bold text-xl">DeMoney</span>
                            </div>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                Redefining digital finance with transparency, security, and world-class design.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-bold mb-6">Product</h4>
                            <ul className="space-y-4 text-sm text-muted-foreground">
                                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-6">Company</h4>
                            <ul className="space-y-4 text-sm text-muted-foreground">
                                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-6">Legal</h4>
                            <ul className="space-y-4 text-sm text-muted-foreground">
                                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-muted-foreground">© 2026 DeMoney Inc. All rights reserved.</p>
                        <div className="flex gap-6">
                            {/* Social placeholders */}
                            <div className="w-5 h-5 bg-white/10 rounded-full hover:bg-primary transition-colors cursor-pointer" />
                            <div className="w-5 h-5 bg-white/10 rounded-full hover:bg-primary transition-colors cursor-pointer" />
                            <div className="w-5 h-5 bg-white/10 rounded-full hover:bg-primary transition-colors cursor-pointer" />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
