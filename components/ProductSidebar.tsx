'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown, Phone, Mail, FileText, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

// Mirroring the structure from Navbar for consistency
const productCategories = [
    { name: 'Nickel Alloys', href: '/nickel', match: 'nickel' },
    { name: 'Titanium Alloys', href: '/titanium-alloys', match: 'titanium' },
    { name: 'Stainless Steel', href: '/stainless-steel', match: 'stainless' },
    { name: 'Copper Alloys', href: '/copper-alloys-exporter', match: 'copper' },
    { name: 'Aluminium Alloys', href: '/aluminium-alloys', match: 'aluminium' },
    {
        name: 'Gasket',
        href: '/gasket',
        match: 'gasket',
        subItems: [
            { name: 'Industrial Gasket', href: '/industrial-gasket' }, // Main one
            { name: 'Spiral Wound Gaskets', href: '/spiral-wound-gasket' },
            { name: 'Grooved Gaskets', href: '/grooved-gasket' },
            { name: 'Metal Jacketed Gaskets', href: '/metal-jacketed-gaskets' },
            { name: 'Ring Joint Gaskets', href: '/ring-joint-gaskets' },
            { name: 'Corrugated Gaskets', href: '/corrugated-gasket' },
            { name: 'Non-Metallic Gaskets', href: '/non-metalic-flat-flange-gaskets' },
            { name: 'PTFE Enveloped Gaskets', href: '/ptfe-enveloped-gaskets' },
            { name: 'Special Gaskets', href: '/special-gaskets' },
        ]
    },
    { name: 'Fasteners', href: '/fasteners', match: 'fasteners' },
    { name: 'Our Speciality', href: '/our-speciality', match: 'speciality' },
];

export default function ProductSidebar() {
    const pathname = usePathname();
    const [openCategory, setOpenCategory] = useState<string | null>(null);

    // Auto-expand based on current URL
    useEffect(() => {
        const found = productCategories.find(cat => pathname.includes(cat.match) || pathname === cat.href);
        if (found) {
            setOpenCategory(found.name);
        }
    }, [pathname]);

    return (
        <div className="space-y-8">
            {/* Category Navigation */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-200">
                    <h3 className="font-bold text-slate-900 uppercase tracking-wider text-sm flex items-center gap-2">
                        <span className="w-1 h-4 bg-primary rounded-full"></span>
                        Product Categories
                    </h3>
                </div>

                <div className="divide-y divide-slate-100">
                    {productCategories.map((cat) => {
                        const isActive = openCategory === cat.name;
                        const isCurrentPage = pathname === cat.href;

                        return (
                            <div key={cat.name} className="group">
                                <Link
                                    href={cat.href}
                                    className={clsx(
                                        "flex items-center justify-between p-4 transition-all duration-300 hover:bg-slate-50",
                                        isCurrentPage ? "bg-primary/5 text-primary font-bold border-l-4 border-l-primary" : "text-slate-700 font-medium border-l-4 border-l-transparent"
                                    )}
                                    onClick={(e) => {
                                        // If it's just a toggle interaction, handle it differently?
                                        // For now, clicking name goes to page.
                                        setOpenCategory(cat.name);
                                    }}
                                >
                                    <span className="flex items-center gap-3">
                                        {isActive && <ChevronRight className="w-4 h-4 text-primary" />}
                                        {cat.name}
                                    </span>
                                    {isActive ? (
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary mb-0.5" />
                                    ) : (
                                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
                                    )}
                                </Link>

                                {/* Sub-items Rendering */}
                                <AnimatePresence>
                                    {(isActive && (cat as any).subItems) && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden bg-slate-50/50"
                                        >
                                            <div className="pl-6 pr-4 py-2 space-y-1">
                                                {(cat as any).subItems.map((sub: any) => (
                                                    <Link
                                                        key={sub.href}
                                                        href={sub.href}
                                                        className={clsx(
                                                            "block py-2 px-4 rounded-lg text-sm transition-colors",
                                                            pathname === sub.href
                                                                ? "bg-white text-primary font-bold shadow-sm"
                                                                : "text-slate-500 hover:text-slate-800 hover:bg-white/50"
                                                        )}
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Quick Actions / Contact */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                    <div>
                        <h3 className="font-bold text-lg mb-2">Need a Quote?</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            Get a fast response for custom sizes and bulk orders.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <a
                            href="mailto:sales@harshsteel.com"
                            className="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors group cursor-pointer"
                        >
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-lg">
                                <Mail className="w-4 h-4 text-white" />
                            </div>
                            <div>
                                <div className="text-xs text-slate-400 font-medium uppercase">Email Sales</div>
                                <div className="font-bold text-sm text-white group-hover:text-amber-400 transition-colors">sales@harshsteel.com</div>
                            </div>
                        </a>

                        <a
                            href="tel:+917666559665"
                            className="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors group cursor-pointer"
                        >
                            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 shadow-lg">
                                <Phone className="w-4 h-4 text-white" />
                            </div>
                            <div>
                                <div className="text-xs text-slate-400 font-medium uppercase">Call Support</div>
                                <div className="font-bold text-sm text-white group-hover:text-amber-400 transition-colors">+91 7666559665</div>
                            </div>
                        </a>
                    </div>

                    <Link
                        href="/contact-us"
                        className="block w-full py-3 bg-primary hover:bg-red-700 text-white font-bold text-center rounded-xl transition-all shadow-lg shadow-primary/25 active:scale-95"
                    >
                        Contact Form
                    </Link>
                </div>

                {/* Decor */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            </div>
        </div>
    );
}
