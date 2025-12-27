'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, ChevronRight } from 'lucide-react';

const features = [
  "ISO 9001:2008 Certified",
  "NABL Approved Testing",
  "Global Exports",
  "Custom Fabrication"
];

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">

      {/* Dynamic Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/hero-bg-v5.png"
          alt="Advanced Metal Fabrication Facility"
          fill
          className="object-cover"
          priority
        />
        {/* Cinematic Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center pt-20">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="p-8 md:p-12"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 py-1.5 px-5 rounded-full bg-blue-900/40 border border-blue-500/30 text-blue-200 font-bold text-xs md:text-sm tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(8,73,132,0.2)]">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Industrial Excellence Since 1997
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight drop-shadow-2xl mb-6"
          >
            Precision <span className="inline-block text-[#7b2627] transform -skew-x-6 mt-2 md:mt-0" style={{ textShadow: "0 0 15px rgba(255,255,255,0.7), 1px 1px 2px rgba(255,255,255,1)" }}>Metal Fabrication</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-lg mb-10"
          >
            Global manufacturer and exporter of high-grade <strong>Nickel Alloys</strong>, <strong>Stainless Steel</strong>, and <strong>Titanium</strong> components for critical industries.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <Link href="/products" className="group relative w-full sm:w-auto px-10 py-5 bg-[#7b2627] text-white font-bold text-lg rounded-xl overflow-hidden transition-all hover:scale-105 shadow-[0_0_30px_rgba(123,38,39,0.3)] hover:shadow-[0_0_50px_rgba(123,38,39,0.5)]">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore Products <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>

            <Link href="/contact-us" className="group w-full sm:w-auto px-10 py-5 bg-white/5 backdrop-blur-xl border border-white/20 text-white font-bold text-lg rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-white/10">
              Get A Quote <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-4 md:gap-8"
        >
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-300 text-xs md:text-sm font-medium bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg border border-white/5 shadow-lg">
              <CheckCircle className="w-4 h-4 text-[#7b2627]" />
              {feature}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, delay: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}
