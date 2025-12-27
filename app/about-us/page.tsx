'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Award, Users, ShieldCheck, History, Globe, TrendingUp, CheckCircle2, Factory, PenTool, Plane, FlaskConical, Ship, Zap } from 'lucide-react';

/* -----------------------------------------------------------------------------------------------
   UNIQUE COMPONENT 1: 3D TILT CARD
   A premium, interactive container that tilts based on mouse position.
----------------------------------------------------------------------------------------------- */
const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - left - width / 2);
        y.set(event.clientY - top - height / 2);
    }

    return (
        <motion.div
            onMouseMove={onMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
            style={{
                rotateX: useTransform(mouseY, [-300, 300], [5, -5]),
                rotateY: useTransform(mouseX, [-300, 300], [-5, 5]),
            }}
            className={`perspective-1000 ${className}`}
        >
            {children}
        </motion.div>
    );
}

/* -----------------------------------------------------------------------------------------------
   MAIN PAGE COMPONENT
----------------------------------------------------------------------------------------------- */
export default function AboutUs() {
    // Parallax & Scroll Effects
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 500], [0, 200]);
    const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.5]);

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans overflow-x-hidden">
            <Navbar />

            <main className="flex-grow">

                {/* 1. HERO SECTION WITH PARALLAX */}
                <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                    {/* Background Parallax Layer */}
                    <motion.div
                        style={{ y: heroY, opacity: heroOpacity }}
                        className="absolute inset-0 z-0"
                    >
                        <Image
                            src="/img/about_hero.png"
                            alt="Harsh Steel Engineering Facility"
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-slate-900/70 mix-blend-multiply" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/40" />
                    </motion.div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-200 font-bold text-sm mb-6 uppercase tracking-wider">
                                <History className="w-4 h-4" /> ISO 9001:2008 Certified
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-[1.1]">
                                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-400 bg-[length:200%_auto] animate-gradient">Harsh Steel</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto font-light leading-relaxed">
                                Experience of over 25+ years in the fields of Stainless Steel & Nickel Alloy trading & manufacturing.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* 2. MAIN CONTENT (Sidebar + Article Layout) */}
                <section className="py-20 bg-white relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

                            {/* DISTINCT SIDEBAR with 3D TILT CARD */}
                            <div className="lg:col-span-4 space-y-10">
                                <TiltCard className="sticky top-24 z-30">
                                    <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-700 shadow-2xl relative overflow-hidden group">
                                        {/* Shine Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                        <h2 className="text-3xl font-black text-white mb-8 tracking-tight relative z-10">
                                            Why <span className="text-blue-400">Harsh Steel?</span>
                                        </h2>

                                        <ul className="space-y-8 relative z-10">
                                            {[
                                                {
                                                    id: "01.",
                                                    title: "Quality",
                                                    desc: "Being an ISO 9001/2008 ce mark certified company. Our quality is never compromised. We work with one policy, \"Quality never come with Price Tag\".",
                                                },
                                                {
                                                    id: "02.",
                                                    title: "Brand Name",
                                                    desc: "Having an experience of over 25+ years in the fields of Stainless Steel & Nickel Alloy trading & manufacturing.",
                                                },
                                                {
                                                    id: "03.",
                                                    title: "Third Party Testing",
                                                    desc: "Each material is provide with respect to third party inspection certified by NABL certified along with MILL TEST CERTIFICATE.",
                                                }
                                            ].map((item, i) => (
                                                <li key={i} className="group/item">
                                                    <div className="flex items-baseline gap-3 mb-2">
                                                        <span className="text-2xl font-black text-slate-500 group-hover/item:text-blue-400 transition-colors">{item.id}</span>
                                                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                                    </div>
                                                    <div className="pl-11">
                                                        <p className="text-slate-400 text-sm leading-relaxed font-medium border-l-2 border-slate-700 pl-4 group-hover/item:border-blue-500 transition-colors duration-300">
                                                            {item.desc}
                                                        </p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </TiltCard>

                                <div className="hidden lg:block relative h-64 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                                    <Image
                                        src="/img/stainless-steel-seamless-pipes-bars.jpg"
                                        alt="Industrial Stock"
                                        fill
                                        className="object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply" />
                                </div>
                            </div>

                            {/* MAIN ARTICLE: ABOUT US (Col-8) */}
                            <div className="lg:col-span-8">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="prose prose-lg prose-slate max-w-none text-justify"
                                >
                                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 not-prose mb-8 tracking-tighter leading-[1.1]">
                                        Masters in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-600 to-primary bg-[length:200%_auto] animate-gradient">High-Temp Alloys</span>
                                    </h2>

                                    <p className="text-lg text-slate-600 font-medium leading-relaxed mb-6">
                                        <strong className="text-slate-900">Harsh Steel</strong> is a master in high temperature nickel and nickel alloys, an exporter and supplier of Nickel alloys and its fabricated components. Nickel and high temperature nickel alloys are formed with a mixture of other metals to resist high temperature applications in Aerospace, Aircraft, Chemical, Pharma, Petrochemical, Acid and alkali plants, Marine, Power and gas Industries.
                                    </p>
                                    <p className="text-lg text-slate-600 font-medium leading-relaxed mb-6">
                                        HARSH STEEL is a professionally managed organization engaged in the manufacturing and exporting of Nickel, Aluminium, Titanium and Duplex steel alloys. Empowered with advanced technology machines and an experienced team, we provide high efficiency products in plates, sheets, bars, coils, pipe fittings, fasteners, forgings and fabricated components as per customer requirements.
                                    </p>

                                    <div className="bg-slate-50 p-8 rounded-2xl border-l-4 border-primary my-10 not-prose">
                                        <p className="text-lg text-slate-700 italic font-medium leading-relaxed">
                                            &quot;Harsh steel, established in <strong className="text-slate-900 not-italic">1997</strong> under the headship of our mentor <strong className="text-slate-900 not-italic">Mr. Dinesh Chandan</strong>, is one of India&apos;s leading Manufacturer, Exporter and stockist of nickel alloys, aerospace aluminium alloys, duplex and high alloy stainless steel, titanium and other niche customised products.&quot;
                                        </p>
                                    </div>

                                    <p className="text-lg text-slate-600 font-medium leading-relaxed mb-6">
                                        Harsh steel operates from Mumbai, Maharashtra, India and our extensive stockholding of Nickel and its alloys in form of Sheets, plates, bars, pipe fittings, flanges, forgings, and fasteners with benchmark quality is supplied and exported across India and countries globally. We are specialist fabricators of Nickel Alloy fabrication and Titanium fabrication for the Pharmaceutical, Chemical, Offshore, Marine, and Defence and Nuclear industries.
                                    </p>
                                    <p className="text-lg text-slate-600 font-medium leading-relaxed mb-10">
                                        Quality assurance is fundamental to our operation. Quality assurance system meets the requirements of the ASME code & in addition most of our mills have been granted the Quality System Certificate (Materials) for the nuclear materials manufacture.
                                    </p>

                                    {/* TEAM & QUALITY GRID */}
                                    <div className="grid md:grid-cols-2 gap-8 not-prose mb-12">
                                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                                            <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 mb-4">
                                                <Users className="text-blue-600" /> Our Team
                                            </h3>
                                            <p className="text-sm text-slate-600 font-medium leading-relaxed">
                                                We have an experienced team including engineers, quality control executives, sales & marketing personnel. Our flexible customer focused approach is designed to accommodate customer requirements ranging from raw material supply to complex CNC precision machined components.
                                            </p>
                                        </div>
                                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                                            <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 mb-4">
                                                <ShieldCheck className="text-primary" /> Certifications
                                            </h3>
                                            <p className="text-sm text-slate-600 font-medium leading-relaxed">
                                                All items supplied are accompanied with <strong>ISO 10474 / EN 10204 / DIN 50049 3.1 certificates</strong>. If required 3.1 Mill TC and 3.2 COT certification is available. Fully approved to <strong>BS EN ISO 9001-2008</strong>.
                                            </p>
                                        </div>
                                    </div>

                                    {/* PRODUCT LISTS */}
                                    <h3 className="text-2xl font-bold text-slate-900 mb-6 not-prose">Stock & Fabrication Portfolio</h3>
                                    <div className="grid md:grid-cols-2 gap-6 not-prose mb-16">
                                        <div className="bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-500/20 transition-colors"></div>
                                            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                                                <CheckCircle2 className="text-blue-400" /> Stock Products
                                            </h4>
                                            <ul className="space-y-3 text-sm text-slate-300 font-medium">
                                                {["Nickel 200 & 201", "Nickel Alloys 400, 600, 800 series", "Hastelloy C276, C22, C2000, B2, X", "Titanium Grades 1, 2, 3, 5 & 7", "Aerospace Aluminium (2024, 7075)", "Duplex & Super Duplex Stainless Steels", "Alloys 904L, 254 SMo"].map((item, i) => (
                                                    <li key={i} className="flex items-start gap-2">
                                                        <span className="w-1 h-1 rounded-full bg-blue-400 mt-2" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="bg-slate-100 p-8 rounded-2xl border border-slate-200 relative group hover:scale-[1.02] transition-transform duration-300">
                                            <h4 className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
                                                <Factory className="text-primary" /> Fabricated Jobs
                                            </h4>
                                            <ul className="space-y-3 text-sm text-slate-600 font-medium">
                                                {["Piping & Forged components", "Discs, Tubes & Rivets", "Manifold valves", "Sheet metal components", "Gaskets & Nozzles", "Valves", "Nuts, Bolts & Studs"].map((item, i) => (
                                                    <li key={i} className="flex items-start gap-2">
                                                        <span className="w-1 h-1 rounded-full bg-primary mt-2" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* A. QUALITY ASSURANCE (Nested) */}
                                    <div className="my-16 not-prose">
                                        <h3 className="text-3xl font-black text-slate-900 mb-8 border-l-8 border-blue-600 pl-6">
                                            Quality & Certification
                                        </h3>
                                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl text-white relative overflow-hidden shadow-xl">
                                            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

                                            <div className="grid gap-8 relative z-10">
                                                <div>
                                                    <p className="text-slate-300 leading-relaxed mb-4 font-light">
                                                        Certification is a pre-requisite. All items supplied are accompanied with <span className="text-white font-bold">ISO 10474 / EN 10204 / DIN 50049 3.1 certificates</span>.
                                                    </p>
                                                    <p className="text-slate-300 leading-relaxed font-light">
                                                        Quality assurance system meets <span className="text-white font-bold">ASME code</span> & most mills have Quality System Certificate (Materials) for nuclear materials.
                                                    </p>
                                                </div>
                                                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                                                    <div className="grid sm:grid-cols-2 gap-4">
                                                        {[
                                                            { label: "Standard Certs", val: "ISO 10474 / EN 10204" },
                                                            { label: "Third Party", val: "3.2 COT Available" },
                                                            { label: "System Approval", val: "BS EN ISO 9001-2008" },
                                                            { label: "Lab Testing", val: "NABL Approved Labs" }
                                                        ].map((item, i) => (
                                                            <div key={i} className="border-b border-white/10 pb-2 last:border-0 last:pb-0">
                                                                <div className="text-[10px] text-blue-400 uppercase tracking-widest font-bold mb-0.5">{item.label}</div>
                                                                <div className="text-sm font-medium text-white">{item.val}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* B. INDUSTRIES (Scanner/List Layout - COMPACT) */}
                                    <div className="my-16 not-prose">
                                        <h3 className="text-2xl font-black text-slate-900 mb-6 border-l-8 border-blue-600 pl-6">
                                            Industries We Serve
                                        </h3>
                                        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                                            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                                                {[
                                                    "Petrochemical Industry",
                                                    "Glass Industry",
                                                    "Defence Industry",
                                                    "Oil & Gas Industry",
                                                    "Chemicals & Fertilizers",
                                                    "Pharmaceuticals Industry",
                                                    "Cement Industries",
                                                    "Sugar Mills & Distilleries",
                                                    "Ship Builders & Marine",
                                                    "Aerospace & Aircraft",
                                                    "Electronic Industry",
                                                    "Paper & Pulp Industry",
                                                    "Nuclear Power Plants"
                                                ].map((ind, i) => (
                                                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                                                        <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
                                                        {ind}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* C. QUOTE (Compact) */}
                                    <div className="mb-0 not-prose">
                                        <div className="bg-amber-50 rounded-2xl p-8 text-center border border-amber-100">
                                            <p className="text-lg text-amber-900 font-medium italic relative z-10 leading-relaxed">
                                                We work with one policy: <span className="font-black not-italic bg-amber-200/50 px-2 rounded">"Quality never comes with a Price Tag"</span>.
                                            </p>
                                        </div>
                                    </div>

                                </motion.div>
                            </div>

                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
