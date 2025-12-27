'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Globe, Award, TrendingUp, CheckCircle2 } from 'lucide-react';

const reasons = [
    {
        id: "01",
        title: "Quality Assurance",
        description: "ISO 9001/2008 certified. We believe \"Quality never comes with a Price Tag\". All materials include Mill Test Certificates.",
        icon: ShieldCheck
    },
    {
        id: "02",
        title: "Experience",
        description: "Over 20 years of excellence in Stainless Steel & Nickel Alloy trading, manufacturing, and global exports.",
        icon: TrendingUp
    },
    {
        id: "03",
        title: "Third Party Testing",
        description: "Materials certified by NABL approved labs with comprehensive third-party inspection support.",
        icon: CheckCircle2
    }
];

export default function WhyHarshSteel() {
    return (
        <section className="py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                    {/* Left Column: Why Choose Us List */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6"
                        >
                            <Award className="w-4 h-4" />
                            WHY CHOOSE US
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.1]"
                        >
                            Why <span className="text-primary">Harsh Steel?</span>
                        </motion.h2>

                        <div className="space-y-8">
                            {reasons.map((reason, idx) => (
                                <motion.div
                                    key={reason.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex gap-6"
                                >
                                    <div className="flex-shrink-0">
                                        <div className="w-16 h-16 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center text-xl font-bold text-[#9b2f30] relative overflow-hidden">
                                            <span className="relative z-10">{reason.id}</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-[#9b2f30] mb-3">
                                            {reason.title}
                                        </h3>
                                        <p className="text-slate-600 leading-relaxed">
                                            {reason.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: About Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-primary/5 transform rotate-3 rounded-3xl" />
                        <div className="relative bg-white p-10 md:p-12 rounded-3xl shadow-2xl border border-slate-100">

                            <h3 className="text-2xl font-bold text-slate-900 mb-6">About Harsh Steel</h3>
                            <p className="text-slate-600 mb-10 leading-relaxed text-lg">
                                Harsh Steel is a master in high temperature nickel and nickel alloys, and a leading supplier of fabricated components. We serve critical industries including <span className="font-semibold text-primary">Aerospace, Chemical, and Power Generation</span>.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center hover:bg-white hover:shadow-lg transition-all duration-300">
                                    <div className="w-12 h-12 bg-blue-100/50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                                        <Globe className="w-6 h-6" />
                                    </div>
                                    <span className="font-bold text-slate-900">Global Presence</span>
                                    <span className="text-xs text-slate-500 mt-1">Exporting Worldwide</span>
                                </div>
                                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center hover:bg-white hover:shadow-lg transition-all duration-300">
                                    <div className="w-12 h-12 bg-emerald-100/50 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                    <span className="font-bold text-slate-900">Certified Quality</span>
                                    <span className="text-xs text-slate-500 mt-1">ISO & NABL Approved</span>
                                </div>
                            </div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 w-24 h-24 bg-accent rounded-full flex items-center justify-center shadow-xl shadow-accent/30 hidden md:flex"
                            >
                                <span className="text-primary font-black text-xl">20+</span>
                                <span className="absolute text-[10px] font-bold text-primary/80 bottom-5">YEARS</span>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
