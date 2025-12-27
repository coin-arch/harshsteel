'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
    return (
        <section className="relative py-20 lg:py-32 bg-slate-50 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl" />
            </div>

            <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6">
                            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                            ABOUT US
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.1]">
                            The finest supplier for <span className="text-primary">oil, gas & aerospace</span>
                        </h2>

                        <div className="space-y-6 text-slate-600 text-lg font-medium leading-relaxed">
                            <p>
                                <span className="font-bold text-slate-800">Harsh Steel</span> is a premier manufacturer and exporter of high-performance Nickel, Titanium, and Duplex Steel alloys. Empowered by advanced technology, we provide precision-engineered plates, pipes, fittings, and fasteners tailored to meet exact customer specifications.
                            </p>
                            <p>
                                We serve critical global sectors including <span className="font-semibold text-primary">Aerospace, Chemical, Marine, and Power Generation</span>. Adhering to strict international quality standards (ISO 9001:2015), our products are crafted to resist extreme temperatures and environments, ensuring a perfect combination of durability and strength.
                            </p>
                        </div>

                        <div className="mt-10">
                            <Link href="/about-us" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/25 hover:bg-primary/90 hover:scale-105 transition-all duration-300 group">
                                Read More
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Image/Visual Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        className="relative"
                    >
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white max-w-lg mx-auto"
                        >
                            {/* Futuristic overlay/sheen */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-overlay z-10" />

                            <Image
                                src="/img/about_us_gen.png" // This will be the generated image
                                alt="Advanced Metal Engineering"
                                width={800}
                                height={600}
                                className="w-full h-auto object-cover"
                            />

                            {/* Animated sheen effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "linear", repeatDelay: 2 }}
                            />
                        </motion.div>

                        {/* Floating Badge/Element */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs hidden md:block"
                        >
                            <div className="flex items-center gap-4 mb-3">
                                <div className="p-3 bg-blue-50 rounded-full">
                                    <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">ISO 9001:2015</h4>
                                    <p className="text-slate-500 text-xs text-nowrap">Certified Company</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
