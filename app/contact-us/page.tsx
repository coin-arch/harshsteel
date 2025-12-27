'use client';

import { useState, FormEvent } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Clock, Globe, ArrowRight } from 'lucide-react';

export default function ContactUs() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        alert("Thank you for your inquiry! We will get back to you shortly.");
        setIsSubmitting(false);
        setFormData({ name: '', email: '', mobile: '', subject: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const fadeInUp: any = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const staggerContainer: any = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-primary/20">
            <Navbar />

            <main className="flex-grow">
                {/* Professional Hero Section */}
                <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-primary/40 to-slate-900"></div>

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-transparent mt-16">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                            className="space-y-6"
                        >
                            <motion.div variants={fadeInUp}>
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-slate-200 text-sm font-medium tracking-wide">
                                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                                    Global Support
                                </span>
                            </motion.div>

                            <motion.h1
                                variants={fadeInUp}
                                className="text-4xl md:text-6xl font-extrabold text-white tracking-tight"
                            >
                                Contact <span className="text-accent">Harsh Steel</span>
                            </motion.h1>

                            <motion.p
                                variants={fadeInUp}
                                className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed"
                            >
                                Get in touch with our engineering team for inquiries about our stainless steel and high-nickel alloy products.
                            </motion.p>
                        </motion.div>
                    </div>
                </section>

                {/* Main Content */}
                <section className="relative z-20 pb-20 px-4 sm:px-6 lg:px-8 -mt-16">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-12 gap-8">

                            {/* Contact Info Cards (Left Column) */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="lg:col-span-4 space-y-4"
                            >
                                {/* Head Office Card */}
                                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-primary hover:shadow-lg transition-shadow duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Head Office</h3>
                                            <p className="text-slate-600 text-sm leading-relaxed">
                                                Siddhivinayak Co-op Hsg.Soc,<br />
                                                Shop No 3, Ground Floor,<br />
                                                Ardeshir Dadi Cross Lane,<br />
                                                Near CP Tank, Mumbai : 400004
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Phone Card */}
                                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-accent hover:shadow-lg transition-shadow duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-accent/10 rounded-lg text-accent-hover">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Contact Numbers</h3>
                                            <div className="space-y-1 text-slate-600 text-sm font-medium">
                                                <p>+91 022 6636 2253</p>
                                                <p>+91 022 2832 2286</p>
                                                <p>+91 7666559665</p>
                                                <p>+91 9324336853</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Email Card */}
                                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-secondary hover:shadow-lg transition-shadow duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-1">Email Us</h3>
                                            <div className="space-y-1 text-slate-600 text-sm font-medium">
                                                <a href="mailto:harshsteel@ymail.com" className="block hover:text-primary transition-colors">harshsteel@ymail.com</a>
                                                <a href="mailto:enquiry@harshsteel.com" className="block hover:text-primary transition-colors">enquiry@harshsteel.com</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Business Hours */}
                                <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                                    <div className="flex items-center gap-4 mb-3">
                                        <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-900">Business Hours</h3>
                                    </div>
                                    <p className="text-slate-600 text-sm pl-11">Mon - Sat: 9:00 AM - 7:00 PM</p>
                                    <p className="text-slate-600 text-sm pl-11">Sunday: Closed</p>
                                </div>
                            </motion.div>

                            {/* Contact Form (Right Column) */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="lg:col-span-8"
                            >
                                <div className="bg-white rounded-xl shadow-xl p-8 border border-slate-100">
                                    <div className="mb-8 border-b border-slate-100 pb-4">
                                        <h2 className="text-2xl font-bold text-primary mb-2">Send us a Message</h2>
                                        <p className="text-slate-500 text-sm">
                                            Fill out the form below for quotes, product information, or general inquiries.
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700">Your Name <span className="text-red-500">*</span></label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 text-slate-800"
                                                    placeholder="Full Name"
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700">Email Address <span className="text-red-500">*</span></label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 text-slate-800"
                                                    placeholder="name@company.com"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700">Phone Number <span className="text-red-500">*</span></label>
                                                <input
                                                    type="tel"
                                                    name="mobile"
                                                    value={formData.mobile}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 text-slate-800"
                                                    placeholder="+91 XXXXX XXXXX"
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700">Subject</label>
                                                <input
                                                    type="text"
                                                    name="subject"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 text-slate-800"
                                                    placeholder="Inquiry about..."
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700">Message <span className="text-red-500">*</span></label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                rows={5}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 text-slate-800 resize-none"
                                                placeholder="Tell us about your requirements..."
                                                required
                                            ></textarea>
                                        </div>

                                        <div className="flex justify-end">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-red-800 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg flex items-center gap-2"
                                            >
                                                {isSubmitting ? (
                                                    <span className="flex items-center gap-2">
                                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                        Sending...
                                                    </span>
                                                ) : (
                                                    <>
                                                        Send Message
                                                        <ArrowRight className="w-4 h-4" />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </motion.div>
                        </div>

                        {/* Additional Info Cards - Clean Grid */}
                        <div className="mt-16 grid md:grid-cols-2 gap-8">
                            {/* Global Reach */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="bg-white p-8 rounded-xl border border-slate-200 hover:border-secondary/30 transition-colors flex items-center gap-6 shadow-sm"
                            >
                                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center text-secondary shrink-0">
                                    <Globe className="w-8 h-8" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-xl text-slate-900 mb-1">Global Export</h4>
                                    <p className="text-slate-600">We proudly export our premium steel products to over <span className="text-secondary font-bold">25+ countries</span> worldwide, ensuring timely delivery and superior quality.</p>
                                </div>
                            </motion.div>

                            {/* Key Person */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="bg-white p-8 rounded-xl border border-slate-200 hover:border-primary/30 transition-colors flex items-center gap-6 shadow-sm"
                            >
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <span className="text-xl font-black">DC</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-xl text-slate-900 mb-1">Key Person</h4>
                                    <p className="text-slate-900 font-bold">Mr. Dinesh Chandan</p>
                                    <p className="text-slate-500 text-sm uppercase tracking-wide">Director</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Map Section */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="mt-16 rounded-xl overflow-hidden shadow-md border border-slate-200 h-[400px] w-full"
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.438125773794!2d72.8231225145405!3d18.95624866065248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce170315e743%3A0x916c73a099da16c1!2sHarsh+Steel!5e0!3m2!1sen!2sin!4v1545371563544"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                            ></iframe>
                        </motion.div>
                    </div>
                </section>

                <Footer />
            </main>
        </div>
    );
}
