import { useEffect } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { FloatingActions } from './components/FloatingActions.tsx';
import { Header } from './components/Header.tsx';
import { EnquiryProvider } from './lib/enquiry-context.tsx';
import { startSmoothScroll } from './lib/scroll.ts';
import { About } from './sections/About.tsx';
import { Contact } from './sections/Contact.tsx';
import { Destinations } from './sections/Destinations.tsx';
import { FinalCta } from './sections/FinalCta.tsx';
import { Footer } from './sections/Footer.tsx';
import { Gallery } from './sections/Gallery.tsx';
import { Hero } from './sections/Hero.tsx';
import { Process } from './sections/Process.tsx';
import { Services } from './sections/Services.tsx';
import { Why } from './sections/Why.tsx';

export function App() {
  useEffect(startSmoothScroll, []);
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <EnquiryProvider>
          <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-brand px-5 py-3 font-semibold text-white focus:translate-y-0">Skip to content</a>
          <Header />
          <main id="main">
            <Hero />
            <Destinations />
            <Services />
            <About />
            <Why />
            <Process />
            <Gallery />
            <FinalCta />
            <Contact />
          </main>
          <Footer />
          <FloatingActions />
        </EnquiryProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
