import { MapPin, Phone, Mail, ArrowRight, Facebook, Linkedin, Twitter, Instagram } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-[#9b2f30]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Main Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 text-center lg:text-left">

                    {/* Column 1: Brand Info */}
                    <div className="space-y-6 flex flex-col items-center lg:items-start">
                        <div className="flex items-center gap-2">
                            <div className="bg-white px-4 py-3 rounded-xl inline-block shadow-lg shadow-white/5">
                                <Image
                                    src="/img/logo.png"
                                    alt="Harsh Steel"
                                    width={280}
                                    height={100}
                                    className="h-14 w-auto object-contain"
                                />
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-400">
                            A leading global manufacturer and exporter of high-grade Nickel Alloys, Titanium, and Stainless Steel components. ISO 9001:2015 Certified.
                        </p>
                        <div className="flex gap-4 pt-2 justify-center lg:justify-start">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#9b2f30] hover:text-white transition-all duration-300">
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Key Products */}
                    <div className="flex flex-col items-center lg:items-start">
                        <h4 className="text-white font-bold mb-6 text-lg">Our Products</h4>
                        <ul className="space-y-3 text-sm w-full">
                            {['Nickel Alloys', 'Titanium Alloys', 'Stainless Steel', 'Copper Alloys'].map((item) => (
                                <li key={item} className="flex justify-center lg:justify-start">
                                    <Link href="/products" className="hover:text-[#9b2f30] transition-colors flex items-center gap-2 group">
                                        <ArrowRight className="w-3 h-3 text-[#9b2f30] opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="-translate-x-4 group-hover:translate-x-0 transition-transform duration-300">{item}</span>
                                    </Link>
                                </li>
                            ))}
                            {['Fasteners', 'Pipe Fittings', 'Flanges', 'Forgings'].map((item) => (
                                <li key={item} className="flex justify-center lg:justify-start">
                                    <Link href="/products" className="hover:text-[#9b2f30] transition-colors flex items-center gap-2 group">
                                        <ArrowRight className="w-3 h-3 text-[#9b2f30] opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="-translate-x-4 group-hover:translate-x-0 transition-transform duration-300">{item}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Quick Links */}
                    <div className="flex flex-col items-center lg:items-start">
                        <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
                        <ul className="space-y-3 text-sm w-full">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About Us', path: '/about-us' },
                                { name: 'Quality Policy', path: '/about-us' },
                                { name: 'Contact Us', path: '/contact-us' },
                                { name: 'Sitemap', path: '/sitemap' }
                            ].map((link) => (
                                <li key={link.name} className="flex justify-center lg:justify-start">
                                    <Link href={link.path} className="hover:text-white transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div className="flex flex-col items-center lg:items-start">
                        <h4 className="text-white font-bold mb-6 text-lg">Get in Touch</h4>
                        <div className="space-y-4 text-sm w-full">
                            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 group text-center lg:text-left">
                                <div className="p-2 bg-slate-800 rounded group-hover:bg-[#9b2f30] transition-colors shrink-0">
                                    <MapPin className="w-5 h-5 text-white" />
                                </div>
                                <p className="text-slate-400">
                                    Shop No 3, Siddhivinayak Soc, CP Tank, Mumbai : 400004, India.
                                </p>
                            </div>
                            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 group text-center lg:text-left">
                                <div className="p-2 bg-slate-800 rounded group-hover:bg-[#9b2f30] transition-colors shrink-0">
                                    <Phone className="w-5 h-5 text-white" />
                                </div>
                                <div className="text-slate-400">
                                    <p>+91 022 6636 2253</p>
                                    <p>+91 7666559665</p>
                                </div>
                            </div>
                            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 group text-center lg:text-left">
                                <div className="p-2 bg-slate-800 rounded group-hover:bg-[#9b2f30] transition-colors shrink-0">
                                    <Mail className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex flex-col">
                                    <a href="mailto:enquiry@harshsteel.com" className="text-slate-400 hover:text-white transition-colors">enquiry@harshsteel.com</a>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Harsh Steel & Alloys. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}
