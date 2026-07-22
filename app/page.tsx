import SmoothScroll from '@/components/smooth-scroll';
import CustomCursor from '@/components/custom-cursor';
import AnimatedBackground from '@/components/animated-background';
import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import Manifesto from '@/components/manifesto';
import Kabinet from '@/components/kabinet';
import Program from '@/components/program';
import DataViz from '@/components/data-viz';
import QuoteSection from '@/components/quote-section';
import Gallery from '@/components/gallery';
import Timeline from '@/components/timeline';
import Footer from '@/components/footer';
import StickyCTA from '@/components/sticky-cta';

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-[#0B0B0B] text-foreground overflow-x-hidden">
        <AnimatedBackground />
        <div className="noise-overlay" />
        <CustomCursor />
        <Navbar />

        <div className="relative z-10">
          <Hero />
          <Manifesto />
          <Kabinet />
          <Program />
          <DataViz />
          <QuoteSection />
          <Gallery />
          <Timeline />
          <Footer />
        </div>

        <StickyCTA />
      </main>
    </SmoothScroll>
  );
}
