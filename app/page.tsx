import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Globe, Star } from 'lucide-react';

// Dynamic Imports for Code Splitting (Below the Fold)
const AboutSection = dynamic(() => import('@/components/AboutSection'), { ssr: true });
const SpecialitySection = dynamic(() => import('@/components/SpecialitySection'), { ssr: true });
const WhyHarshSteel = dynamic(() => import('@/components/WhyHarshSteel'), { ssr: true });
const ProductShowcase = dynamic(() => import('@/components/ProductShowcase'), { ssr: true });
const GlobalPresence = dynamic(() => import('@/components/GlobalPresence'), { ssr: true });
const FabricationCTA = dynamic(() => import('@/components/FabricationCTA'), { ssr: true });

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <AboutSection />

        <WhyHarshSteel />

        {/* Specialized Areas */}
        <SpecialitySection />

        {/* Product Categories */}
        <ProductShowcase />

        {/* Global Reach */}
        <GlobalPresence />

        {/* Call to Action */}

        <FabricationCTA />
      </main>
      <Footer />
    </div>
  );
}
