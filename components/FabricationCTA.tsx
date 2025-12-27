'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Hammer } from 'lucide-react';

export default function FabricationCTA() {
    return (
        <section className="relative py-24 overflow-hidden bg-gradient-to-br from-gray-50 to-slate-100">
            {/* Subtle Pattern Background */}
            <div className="absolute inset-0 opacity-[0.3] mix-blend-multiply"
                style={{
                    backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                    backgroundSize: '24px 24px'
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6"
                >
                    <Hammer className="w-4 h-4" />
                    FABRICATION SERVICES
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.1]"
                >
                    Need Custom <span className="text-primary">Fabrication?</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-slate-600 font-medium max-w-3xl mx-auto mb-10 leading-relaxed"
                >
                    We specialize in custom <span className="text-slate-900 font-bold">nickel and titanium alloy fabrication</span> for your specific industrial needs.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <Link
                        href="/contact-us"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-[#9b2f30] text-white font-bold text-lg uppercase tracking-widest rounded-full hover:bg-[#b93839] transition-all shadow-xl hover:shadow-[#9b2f30]/30 transform hover:-translate-y-1"
                    >
                        Get a Quote <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}
