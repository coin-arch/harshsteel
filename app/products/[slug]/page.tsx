// import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedContent from '@/components/AnimatedContent';
import { Metadata } from 'next';

// Init Supabase Client
import { supabase } from '@/lib/supabase';

// 1. Generate Static Params for SSG
export async function generateStaticParams() {
    const { data: pages } = await supabase.from('site_pages').select('slug');
    return (pages || []).map((page) => ({
        slug: page.slug,
    }));
}

// 2. Fetch Data
async function getPageData(slug: string) {
    const { data, error } = await supabase
        .from('site_pages')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error || !data) return null;
    return data;
}

// 3. Metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const page = await getPageData(slug);
    if (!page) return { title: 'Page Not Found' };

    return {
        title: page.title || 'Harsh Steel',
        description: page.meta_description || 'Harsh Steel Product',
    };
}

// 4. Page Component
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = await getPageData(slug);

    if (!page) notFound();

    // Filter content blocks
    const contentBlocks = (page.content_blocks || []).filter((block: any) =>
        !(block.type === 'heading' && (
            !block.content ||
            !block.content.trim() ||
            block.content.trim().startsWith('Enquiry for')
        ))
    );

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />

            <main className="flex-grow py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                {/* Header */}
                <h1 className="text-4xl font-bold text-primary mb-8 border-b border-gray-200 pb-4">
                    {page.heading_1 || page.title}
                </h1>

                {/* Dynamic Content Rendering */}
                <div className="mt-8">
                    <AnimatedContent contentBlocks={contentBlocks} />
                </div>
            </main>

            <Footer />
        </div>
    );
}
