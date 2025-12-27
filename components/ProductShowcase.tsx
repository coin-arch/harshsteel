'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const products = [
    {
        name: "Nickel Alloys",
        image: "/img/img8.jpg",
        desc: "High-Performance Materials"
    },
    {
        name: "Titanium Alloys",
        image: "/img/img9.jpg",
        desc: "Aerospace Grade Strength"
    },
    {
        name: "Copper Alloys",
        image: "/img/img10.jpg",
        desc: "Superior Conductivity"
    },
    {
        name: "Stainless Steel",
        image: "/img/img13.jpg",
        desc: "Industrial Standard"
    },
    {
        name: "Aluminium Alloys",
        image: "/img/img14.jpg",
        desc: "Lightweight Solutions"
    },
    {
        name: "Gasket",
        image: "/img/img15.jpg",
        desc: "Precision Sealing"
    },
    {
        name: "Fasteners",
        image: "/img/img16.jpg",
        desc: "High-Tensile Strength"
    },
    {
        name: "Our Speciality",
        image: "/img/img12.JPG",
        desc: "Custom Components"
    }
];

const cardVariants: any = {
    rest: { y: 0 },
    hover: {
        y: -10,
        transition: {
            type: "spring" as const,
            stiffness: 300,
            damping: 20
        }
    }
};

const imageVariants: any = {
    rest: { scale: 1 },
    hover: {
        scale: 1.15,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94] as const
        }
    }
};

const overlayVariants: any = {
    rest: { opacity: 0.5 },
    hover: {
        opacity: 0.3,
        transition: { duration: 0.5 }
    }
};

const glassVariants: any = {
    rest: { y: 10, backdropFilter: "blur(8px)" },
    hover: {
        y: 0,
        backdropFilter: "blur(12px)",
        transition: {
            type: "spring" as const,
            stiffness: 300,
            damping: 25
        }
    }
};

const textRevealVariants: any = {
    rest: { opacity: 0, height: 0, marginTop: 0 },
    hover: {
        opacity: 1,
        height: "auto",
        marginTop: 4,
        transition: {
            duration: 0.3,
            delay: 0.1
        }
    }
};

const arrowVariants: any = {
    rest: { scale: 1, rotate: 0, backgroundColor: "rgba(255,255,255,0.2)" },
    hover: {
        scale: 1.1,
        rotate: 45,
        backgroundColor: "#ffffff",
        color: "#0f172a",
        transition: { duration: 0.3 }
    }
};

export default function ProductShowcase() {
    return (
        <section className="py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                        OUR CATALOG
                    </motion.div>
                    <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.1]">
                        Premium <span className="text-primary">Product Range</span>
                    </h2>
                    <p className="text-lg text-slate-600 font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
                        Explore our extensive inventory of high-grade metal components, engineered for excellence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product, idx) => (
                        <motion.div
                            key={idx}
                            initial="rest"
                            whileHover="hover"
                            animate="rest"
                            variants={cardVariants}
                            viewport={{ once: true }}
                            className="relative h-[360px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl"
                        >
                            {/* Full Height Image */}
                            <motion.div className="absolute inset-0 w-full h-full" variants={imageVariants}>
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>

                            {/* Gradient Overlay */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"
                                variants={overlayVariants}
                            />

                            {/* Floating Glass Label */}
                            <motion.div
                                className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/10 border border-white/20 shadow-lg overflow-hidden"
                                variants={glassVariants}
                            >
                                {/* Shine Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

                                <div className="flex justify-between items-start relative z-10">
                                    <div className="flex flex-col">
                                        <h3 className="text-white font-bold text-lg tracking-wide drop-shadow-md">
                                            {product.name}
                                        </h3>
                                        <motion.p
                                            variants={textRevealVariants}
                                            className="text-slate-200 text-xs font-medium uppercase tracking-wider overflow-hidden"
                                        >
                                            {product.desc}
                                        </motion.p>
                                    </div>
                                    <motion.div
                                        variants={arrowVariants}
                                        className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm text-white"
                                    >
                                        <ArrowUpRight className="w-4 h-4" />
                                    </motion.div>
                                </div>
                            </motion.div>

                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <Link
                        href="/product"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                    >
                        View Complete Catalog <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
