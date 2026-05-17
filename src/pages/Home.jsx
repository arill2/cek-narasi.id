import { useRef } from 'react';
import Navbar       from '@/components/layout/Navbar';
import Footer       from '@/components/layout/Footer';
import HeroSection  from '@/components/homepage/HeroSection';
import RecentChecks from '@/components/homepage/RecentChecks';
import HowItWorks   from '@/components/homepage/HowItWorks';
import { usePageTransition } from '@/hooks/usePageTransition';
import { useReveal } from '@/hooks/useReveal';

export default function Home() {
  const pageRef = usePageTransition();
  const mainRef = useRef(null);
  useReveal(mainRef); // Global scroll reveal for data-animate elements

  return (
    <div ref={pageRef} className="page-wrapper min-h-screen bg-gray-900">
      <Navbar />

      <main ref={mainRef}>
        <HeroSection />

        <div data-animate="fade-up">
          <RecentChecks />
        </div>

        <div data-animate="fade-up">
          <HowItWorks />
        </div>
      </main>

      <Footer />
    </div>
  );
}
