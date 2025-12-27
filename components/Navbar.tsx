'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, ArrowRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about-us' },
    {
        name: 'Products',
        href: '/product',
        children: [
            { name: 'Nickel Alloys', href: '/nickel' },
            { name: 'Titanium Alloys', href: '/titanium-alloys' },
            { name: 'Stainless Steel', href: '/stainless-steel' },
            { name: 'Copper Alloys', href: '/copper-alloys-exporter' },
            { name: 'Aluminium Alloys', href: '/aluminium-alloys' },
            { name: 'Gasket', href: '/gasket' },
            { name: 'Fasteners', href: '/fasteners' },
            { name: 'Our Speciality', href: '/our-speciality' },
        ]
    },
    { name: 'Specifications', href: '/specifications' },
    { name: 'Contact Us', href: '/contact-us' },
];

const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
            duration: 0.5
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
};

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="fixed w-full z-[999] font-sans"
        >
            {/* Header Background Wrapper - Sits on top of Mobile Menu */}
            <div
                className={clsx(
                    "relative z-50 transition-all duration-300 border-b",
                    scrolled
                        ? "bg-white/95 backdrop-blur-xl shadow-md border-slate-200/50 py-2"
                        : "bg-white/90 backdrop-blur-lg border-white/10 py-3 shadow-sm"
                )}
            >
                <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-4 xl:px-8">
                    <div className="flex items-center justify-between gap-2 lg:gap-4 relative">

                        {/* Logo Section */}
                        <Link href="/" className="flex-shrink-0 flex items-center gap-4 relative z-50 group">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                                <Image
                                    src="/img/logo.png"
                                    alt="Harsh Steel"
                                    width={280}
                                    height={100}
                                    className="h-8 sm:h-10 md:h-12 lg:h-12 xl:h-16 w-auto object-contain drop-shadow-sm"
                                    priority
                                />
                            </motion.div>
                        </Link>

                        {/* Desktop Navigation - Flex Centered */}
                        <div className="hidden lg:flex items-center justify-center flex-1 px-2 xl:px-4">
                            <motion.div className="flex items-center space-x-0.5 xl:space-x-1">
                                {navLinks.map((link, index) => {
                                    const isActive = pathname === link.href;
                                    const hasChildren = link.children && link.children.length > 0;

                                    return (
                                        <motion.div
                                            key={link.name}
                                            variants={itemVariants}
                                            className="relative px-0.5 xl:px-1"
                                            onMouseEnter={() => setHoveredIndex(index)}
                                            onMouseLeave={() => setHoveredIndex(null)}
                                        >
                                            <Link
                                                href={link.href}
                                                className={clsx(
                                                    "relative z-10 px-2 lg:px-3 xl:px-4 py-2 text-xs lg:text-sm font-bold uppercase tracking-wide transition-colors duration-200 flex items-center gap-1 rounded-full whitespace-nowrap",
                                                    isActive ? "text-primary" : "text-slate-700",
                                                    hoveredIndex === index ? "text-primary" : ""
                                                )}
                                            >
                                                {link.name}
                                                {hasChildren && <ChevronDown className="w-3 h-3 lg:w-3.5 lg:h-3.5 mt-0.5 group-hover:rotate-180 transition-transform duration-300" />}
                                            </Link>

                                            {/* Magnetic Pill Hover Effect */}
                                            {hoveredIndex === index && (
                                                <motion.div
                                                    layoutId="navbar-pill"
                                                    className="absolute inset-0 bg-slate-100/80 rounded-full -z-0 backdrop-blur-sm"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                    transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                                                />
                                            )}

                                            {/* Dropdown Menu */}
                                            <AnimatePresence>
                                                {hasChildren && hoveredIndex === index && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                        transition={{ duration: 0.2, ease: "easeOut" }}
                                                        className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 lg:w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden ring-1 ring-black/5"
                                                    >
                                                        <div className="p-2 space-y-1">
                                                            {link.children!.map((child, i) => (
                                                                <motion.div
                                                                    key={child.name}
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: i * 0.05 }}
                                                                >
                                                                    <Link
                                                                        href={child.href}
                                                                        className="group flex items-center justify-between px-4 py-3 text-sm font-medium text-slate-600 hover:text-primary hover:bg-slate-50/80 rounded-xl transition-all"
                                                                    >
                                                                        {child.name}
                                                                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-accent" />
                                                                    </Link>
                                                                </motion.div>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    );
                                })}
                            </motion.div>
                        </div>

                        {/* CTA Section */}
                        <div className="hidden lg:flex items-center justify-end gap-3 xl:gap-6 flex-shrink-0">
                            <motion.div
                                variants={itemVariants}
                                className="flex items-center gap-3 xl:gap-6"
                            >
                                <a href="tel:+917666559665" className="hidden xl:flex flex-col items-end text-right group cursor-pointer">
                                    <span className="text-xs text-slate-500 font-semibold group-hover:text-primary transition-colors">24/7 Support</span>
                                    <span className="text-primary font-bold text-sm tracking-wide flex items-center gap-1 group-hover:scale-105 transition-transform origin-right">
                                        <Phone className="w-3.5 h-3.5 fill-current" /> +91 7666559665
                                    </span>
                                </a>

                                <Link href="/contact-us" className="relative group">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="relative overflow-hidden px-4 lg:px-6 xl:px-8 py-2 lg:py-3 bg-gradient-to-br from-primary to-blue-900 text-white text-xs lg:text-sm font-bold uppercase rounded-full shadow-lg shadow-blue-900/25"
                                    >
                                        <span className="relative z-10 flex items-center gap-2">
                                            Get Quote <Sparkles className="w-3 h-3 lg:w-4 lg:h-4" />
                                        </span>

                                        {/* Shimmer Effect */}
                                        <motion.div
                                            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                                            initial={{ x: '-100%' }}
                                            animate={{ x: '200%' }}
                                            transition={{ repeat: Infinity, duration: 2, ease: "linear", delay: 1 }}
                                        />
                                    </motion.div>
                                </Link>
                            </motion.div>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <div className="lg:hidden flex items-center z-50">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="p-2 text-primary focus:outline-none bg-slate-50 rounded-full"
                            >
                                <AnimatePresence mode='wait'>
                                    {isOpen ? (
                                        <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                                            <X className="w-6 h-6" />
                                        </motion.div>
                                    ) : (
                                        <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                                            <Menu className="w-6 h-6" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
                        animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
                        exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-t border-slate-100 shadow-2xl overflow-hidden"
                        style={{ maxHeight: "85vh", overflowY: "auto" }}
                    >
                        <div className="flex flex-col space-y-6 p-6">
                            {navLinks.map((link, i) => {
                                const hasChildren = link.children && link.children.length > 0;
                                const isExpanded = expandedMobileItem === link.name;

                                return (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <div
                                            className="group"
                                            onClick={() => {
                                                if (hasChildren) {
                                                    setExpandedMobileItem(isExpanded ? null : link.name);
                                                } else {
                                                    setIsOpen(false);
                                                }
                                            }}
                                        >
                                            <div className={clsx(
                                                "flex items-center justify-between py-2 cursor-pointer transition-colors",
                                                hasChildren ? "text-slate-800" : "text-slate-800"
                                            )}>
                                                {hasChildren ? (
                                                    // Button behavior for parent items
                                                    <span className={clsx(
                                                        "text-2xl font-bold tracking-tight transition-colors",
                                                        isExpanded ? "text-primary" : "group-hover:text-primary"
                                                    )}>
                                                        {link.name}
                                                    </span>
                                                ) : (
                                                    // Link behavior for direct links
                                                    <Link
                                                        href={link.href}
                                                        className="text-2xl font-bold tracking-tight text-slate-800 hover:text-primary transition-colors block w-full"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {link.name}
                                                    </Link>
                                                )}

                                                {hasChildren && (
                                                    <div className={clsx(
                                                        "p-2 rounded-full transition-all duration-300",
                                                        isExpanded ? "bg-primary/10 rotate-180" : "bg-slate-50 group-hover:bg-slate-100"
                                                    )}>
                                                        <ChevronDown className={clsx(
                                                            "w-5 h-5 transition-colors",
                                                            isExpanded ? "text-primary" : "text-slate-500"
                                                        )} />
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Expandable Sub-menu */}
                                        <AnimatePresence>
                                            {hasChildren && isExpanded && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="pl-4 space-y-3 mt-2 mb-4 border-l-2 border-slate-100 ml-2">
                                                        {link.children!.map((child, idx) => (
                                                            <motion.div
                                                                key={child.name}
                                                                initial={{ opacity: 0, x: -10 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                transition={{ delay: idx * 0.05 }}
                                                            >
                                                                <Link
                                                                    href={child.href}
                                                                    className="block text-slate-600 font-medium text-lg hover:text-primary py-1 transition-colors"
                                                                    onClick={() => setIsOpen(false)}
                                                                >
                                                                    {child.name}
                                                                </Link>
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="mt-8 pb-10"
                            >
                                <Link
                                    href="/contact-us"
                                    className="block w-full text-center py-4 bg-primary text-white text-lg font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-transform"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Get Free Quote
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
