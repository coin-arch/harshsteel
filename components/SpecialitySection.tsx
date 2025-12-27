'use client';

import { motion } from 'framer-motion';
import { Settings, Anchor, Layers, Activity, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const specialties = [
    {
        id: "01",
        category: "Precision Components",
        description: "High-tolerance Spray Nozzles, Instrumentation Fittings, and complex CNC machined parts.",
        icon: Settings,
        items: ["Spray Nozzles", "Instrumentation Fittings", "CNC Components", "Valves"]
    },
    {
        id: "02",
        category: "Specialized Tubing",
        description: "Complete piping solutions including Designer Sheets, Capillary Tubes, and High-Pressure Hoses.",
        icon: Layers,
        items: ["Designer Sheets", "Capillary Tubes", "SS Hoses", "Pharma Tubing"]
    },
    {
        id: "03",
        category: "Heavy Industry",
        description: "Rugged Refractory Anchors, Forgings, and Marine Fittings for extreme environments.",
        icon: Anchor,
        items: ["Refractory Anchors", "Forgings", "Marine Fittings", "Fasteners"]
    },
    {
        id: "04",
        category: "Medical & Architectural",
        description: "Bio-compatible Titanium Implants and premium Architectural Railings and finishes.",
        icon: Activity,
        items: ["Titanium Implants", "Surgical Steel", "Architecture", "Duplex Steel"]
    }
];

export default function SpecialitySection() {
    return (
        <section className="py-20 bg-slate-50 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.3]"
                style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6">
                        <Settings className="w-4 h-4 animate-spin-slow" />
                        OUR SPECIALITY
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.1]">
                        Our <span className="text-primary">Speciality</span>
                    </h2>
                    <p className="text-lg text-slate-600 font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
                        World-class engineering solutions for critical applications.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {specialties.map((spec, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-lg overflow-hidden border border-slate-200 hover:border-[#9b2f30]/50 hover:shadow-lg transition-all duration-300 group"
                        >
                            {/* Red Accent Top Bar */}
                            <div className="h-1 w-full bg-[#9b2f30]" />

                            <div className="p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <div className="p-2 bg-[#9b2f30]/5 rounded border border-[#9b2f30]/10">
                                        <spec.icon className="w-6 h-6 text-[#9b2f30]" />
                                    </div>
                                    <span className="text-4xl font-black text-slate-100 select-none group-hover:text-[#9b2f30]/10 transition-colors">{spec.id}</span>
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 mb-2 uppercase tracking-wide group-hover:text-[#9b2f30] transition-colors">
                                    {spec.category}
                                </h3>

                                <p className="text-slate-500 mb-4 text-sm leading-relaxed">
                                    {spec.description}
                                </p>

                                <ul className="space-y-2 pt-4 border-t border-slate-100">
                                    {spec.items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-[#9b2f30]" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-[#9b2f30] text-white font-bold text-base uppercase tracking-widest rounded hover:bg-[#822526] transition-all shadow-md hover:shadow-[#9b2f30]/20"
                    >
                        View Product Range <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
