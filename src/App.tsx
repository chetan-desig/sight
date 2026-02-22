import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { WheelCanvas, WheelCanvasHandle } from './components/WheelCanvas';
import { CustomCursor } from './components/CustomCursor';
import { cn } from './lib/utils';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<WheelCanvasHandle>(null);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // GSAP Animations
    const ctx = gsap.context(() => {
      // Background Image Sequence Animation
      const frameCount = 192;
      const airplay = { frame: 0 };

      gsap.to(airplay, {
        frame: frameCount - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
          trigger: '#section-hero',
          start: 'top top',
          endTrigger: '#section-craft',
          end: 'bottom bottom',
          scrub: 0.5,
        },
        onUpdate: () => {
          if (wheelRef.current) {
            wheelRef.current.setFrame(Math.round(airplay.frame));
          }
        },
      });

      // Section Text Reveals
      const sections = ['#section-philosophy', '#section-craft'];
      sections.forEach((section) => {
        gsap.from(`${section} .reveal-text`, {
          x: 100,
          opacity: 0,
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 20%',
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} id="viewport" className="relative">
      <CustomCursor />
      <TopNav />
      <Sidebar />
      <WheelCanvas ref={wheelRef} />

      <main className="relative z-20">
        {/* Section 1: Hero */}
        <section id="section-hero" className="h-screen flex flex-col items-center justify-center px-24">
          <h1 className="text-6xl md:text-8xl lg:text-[10vw] leading-none text-center mb-12">
            Optical<br />Clarity
          </h1>
          <button className="group relative px-12 py-4 border border-tech-grey/30 overflow-hidden transition-colors hover:text-rich-black">
            <div className="absolute inset-0 bg-tech-grey translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative z-10 font-mono text-xs tracking-[0.3em]">VIEW COLLECTION</span>
          </button>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
            <span className="font-mono text-[10px] tracking-widest">SCROLL TO FOCUS</span>
            <div className="w-[1px] h-12 bg-tech-grey animate-pulse" />
          </div>
        </section>

        {/* Section 2: Philosophy */}
        <section id="section-philosophy" className="h-screen flex items-center justify-end px-12 md:px-24">
          <div className="max-w-xl text-right">
            <h2 className="text-4xl md:text-6xl mb-8 reveal-text">Philosophy</h2>
            <p className="ml-auto reveal-text">
              Sight is the most profound of human senses. Our philosophy centers on the elimination of visual noise.
              By utilizing high-index polymers and precision-ground optics, we create a lens that doesn't just
              correct vision, but enhances the very nature of perception.
            </p>
            <div className="mt-12 flex justify-end gap-4 reveal-text">
              <div className="w-12 h-[1px] bg-current self-center" />
              <span className="font-mono text-xs">01 // CLARITY WITHOUT COMPROMISE</span>
            </div>
          </div>
        </section>

        {/* Section 3: Craft */}
        <section id="section-craft" className="h-screen flex items-start justify-center pt-32 px-12 md:px-24">
          <div className="max-w-2xl text-center">
            <h2 className="text-4xl md:text-6xl mb-8 reveal-text">The Craft</h2>
            <p className="mx-auto reveal-text">
              Hand-finished in the heart of the Dolomites, each SIGHT frame is carved from a single block of
              bio-acetate. Our hinges are custom-engineered from surgical-grade titanium, ensuring a
              lifetime of frictionless operation and perfect alignment.
            </p>

            <div className="grid grid-cols-3 gap-8 mt-24 reveal-text">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] opacity-50">WEIGHT</span>
                <span className="text-2xl font-bold">12.8 G</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] opacity-50">LENS</span>
                <span className="text-2xl font-bold">ZEISS OPTIC</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] opacity-50">FRAME</span>
                <span className="text-2xl font-bold">TITANIUM</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Contact/Footer */}
        <section id="section-contact" className="h-[50vh] flex flex-col items-center justify-center bg-rich-black text-tech-grey">
          <h2 className="text-2xl mb-8">Refine your vision.</h2>
          <div className="flex gap-12 font-mono text-xs tracking-widest opacity-50">
            <a href="#" className="hover:opacity-100 transition-opacity">INSTAGRAM</a>
            <a href="#" className="hover:opacity-100 transition-opacity">JOURNAL</a>
            <a href="#" className="hover:opacity-100 transition-opacity">STOCKISTS</a>
          </div>
          <div className="mt-12 font-mono text-[8px] opacity-20">
            © 2026 SIGHT PRECISION EYEWEAR. ALL RIGHTS RESERVED.
          </div>
        </section>
      </main>
    </div>
  );
}
