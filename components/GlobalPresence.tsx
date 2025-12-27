'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Globe, TrendingUp, Award, MapPin } from 'lucide-react';

export default function GlobalPresence() {
    return (
        <section className="min-h-[600px] lg:h-[85vh] flex items-center bg-slate-50 relative overflow-hidden py-12 lg:py-0">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-blue-100/40 rounded-full blur-3xl mix-blend-multiply" />
                <div className="absolute bottom-[10%] right-[5%] w-64 h-64 bg-indigo-100/40 rounded-full blur-3xl mix-blend-multiply" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full h-full flex flex-col justify-center">

                {/* Header - Aligned to Standard */}
                <div className="text-left mb-8 lg:mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="max-w-4xl"
                    >
                        <div className="inline-flex items-center gap-2 text-blue-600 font-bold text-xs mb-3 uppercase tracking-wider">
                            <Globe className="w-4 h-4" /> Global Reach
                        </div>
                        {/* Standardized H2 Classes */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                            Exporting Excellence to <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">60+ Countries</span>
                        </h2>
                    </motion.div>
                </div>

                {/* Content Grid - Top Aligned items-start */}
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start h-full content-start">

                    {/* Map Container - Left Column */}
                    <div className="lg:col-span-8 w-full">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-2 md:p-4 w-full"
                        >
                            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-50/50">
                                <Image
                                    src="/img/global-map.png"
                                    alt="Harsh Steel Global Network"
                                    fill
                                    className="object-contain"
                                    priority={false}
                                />
                            </div>
                        </motion.div>
                    </div>

                    {/* Stats Column - Right Column (Starts at same top line) */}
                    <div className="lg:col-span-4 flex flex-col gap-4 mt-8 lg:mt-0">
                        {[
                            {
                                icon: TrendingUp,
                                label: "Years of Excellence",
                                value: "25+",
                                desc: "Consistent growth & quality since 1997"
                            },
                            {
                                icon: MapPin,
                                label: "Global Clients",
                                value: "500+",
                                desc: "Serving petrochemical & marine giants"
                            },
                            {
                                icon: Award,
                                label: "Quality Certified",
                                value: "100%",
                                desc: "ISO 9001:2008 & PED Certified Materials"
                            }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all group"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="shrink-0 p-3 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-3xl font-black text-slate-900 leading-none mb-1">{stat.value}</h3>
                                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">{stat.label}</div>
                                        <p className="text-slate-400 text-sm font-medium leading-snug">{stat.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
