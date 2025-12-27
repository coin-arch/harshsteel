

// import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductSidebar from '@/components/ProductSidebar';
import { ArrowRight, CheckCircle2, ChevronRight, Share2, Printer, Download, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import AnimatedContent from '@/components/AnimatedContent';

// Init Supabase Client
import { supabase } from '@/lib/supabase';

// 2. Fetch Data (Client-side wrappable or server)
async function getPageData(slug: string) {
    const { data, error } = await supabase
        .from('site_pages')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error || !data) return null;
    return data;
}

// 4. Page Component
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = await getPageData(slug);

    if (!page) notFound();

    const title = page.heading_1 || page.title;

    // Handle potential stringified JSON
    let contentBlocks = page.content_blocks;
    if (typeof contentBlocks === 'string') {
        try {
            contentBlocks = JSON.parse(contentBlocks);
        } catch (e) {
            console.error('Failed to parse content_blocks', e);
            contentBlocks = [];
        }
    }

    // Filter out empty headings, unwanted "Enquiry for" headings, and headings that duplicate the page title
    if (Array.isArray(contentBlocks)) {
        contentBlocks = contentBlocks.filter((block: any) => {
            if (block.type === 'heading') {
                const content = block.content?.trim() || '';
                if (!content) return false;
                if (content.startsWith('Enquiry for')) return false;

                // Check for duplicate title
                // Normalize both strings for comparison (remove special chars, lowercase)
                const normContent = content.toLowerCase().replace(/[^a-z0-9]/g, '');
                const normTitle = title.toLowerCase().replace(/[^a-z0-9]/g, '');

                // If the heading is effectively the same as the title, remove it
                if (normContent === normTitle || normContent.includes(normTitle) || normTitle.includes(normContent)) {
                    // Only filter if it's a main heading (h1, h2) or if it's the very first block?
                    // Let's being strict: if it matches title, skip it.
                    return false;
                }
            }
            return true;
        });
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-primary/10 selection:text-primary">
            <Navbar />

            {/* Hero / Header Section */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="/img/page-banner.png"
                        alt="Background"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-50/10"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl">
                        <div className="flex items-center gap-3 text-xl text-white/90 font-medium mb-0 animate-fade-in-up">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <ChevronRight className="w-5 h-5 text-white/50" />
                            <Link href="/product" className="hover:text-white transition-colors">Products</Link>
                            <ChevronRight className="w-5 h-5 text-white/50" />
                            <span className="text-white font-bold truncate max-w-[400px]">{title}</span>
                        </div>
                    </div>
                </div>
            </div>

            <main className="flex-grow py-12 lg:py-24 px-4 sm:px-6 lg:px-8 w-full relative z-20 -mt-10 lg:-mt-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                        {/* Sidebar */}
                        <div className="lg:col-span-1 hidden lg:block">
                            <div className="sticky top-32">
                                <ProductSidebar />
                            </div>
                        </div>

                        {/* Main Content Area */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 lg:p-16 shadow-2xl shadow-slate-200/50 ring-1 ring-slate-100/80 relative overflow-hidden">

                                {/* Subtle background decoration */}
                                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60 pointer-events-none"></div>

                                {/* Title and Intro moved from Banner */}
                                <div className="mb-10 border-b border-slate-100 pb-8">
                                    <h1 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-6">
                                        {title}
                                    </h1>
                                    <div className="h-1.5 w-24 bg-gradient-to-r from-primary via-amber-500 to-primary rounded-full mb-6"></div>

                                    <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-4xl text-justify font-medium">
                                        Premium grade {title} manufactured to exact specifications.
                                        Trusted by aerospace, marine, and industrial sectors worldwide.
                                    </p>
                                </div>

                                <AnimatedContent contentBlocks={contentBlocks} />

                            </div>

                            {/* Mobile Sidebar (optional, or rely on navbar menu) */}
                        </div>
                    </div>

                    {/* Footer Call to Action area instead of Sidebar */}
                    <div className="mt-16 text-center max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">Have specific requirements?</h3>
                        <p className="text-slate-500 mb-8 text-lg">Our engineering team can help you select the perfect grade for your application.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/contact-us" className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/25 hover:bg-red-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                                <Mail className="w-5 h-5" /> Request Quote
                            </Link>
                            <a href="tel:+917666559665" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-bold rounded-full shadow-md hover:shadow-lg border border-slate-200 hover:border-slate-300 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                                <Phone className="w-5 h-5 text-primary" /> +91 7666559665
                            </a>
                        </div>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
