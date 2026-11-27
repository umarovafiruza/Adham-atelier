'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';

export const AnimationProvider: React.FC = () => {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  // Helper: reveal any element currently in or above the viewport
  const revealVisibleElements = () => {
    const vh = window.innerHeight || 900;
    document.querySelectorAll('.reveal, .reveal-img, .split, .hero-fade, [data-stagger] > *').forEach((el) => {
      if (el.classList.contains('show')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh * 0.98) {
        el.classList.add('show');
      }
    });
  };

  // 1. Scroll Progress Bar (A6) + Header Hide/Shrink (A3, A4) + Back to Top (A8) + Fallback reveal
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const y = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }

        const header = document.querySelector('.header-anim');
        if (header) {
          header.classList.toggle('header-scrolled', y > 50);
          header.classList.toggle('header-hide', y > lastY && y > 200);
        }

        setShowTop(y > 600);
        revealVisibleElements();

        lastY = y;
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 2. IntersectionObserver for Scroll Reveal & Stagger (B1, B6, B7, B8, A9)
  useEffect(() => {
    const timer = setTimeout(() => {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('show');
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px 50px 0px' }
      );

      document.querySelectorAll('.reveal, .reveal-img, .split, .hero-fade, [data-stagger] > *').forEach((el) => {
        io.observe(el);
      });

      document.querySelectorAll('.hero-split').forEach((el) => {
        el.classList.add('show');
      });

      // Immediately reveal anything visible on screen
      revealVisibleElements();

      return () => io.disconnect();
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div ref={progressRef} className="scroll-progress-bar" aria-hidden="true" />
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Tepaga qaytish"
        className={`back-to-top w-11 h-11 rounded-full bg-[#0D1216] text-[#F9F8F6] border border-white/15 flex items-center justify-center hover:bg-black cursor-pointer ${
          showTop ? 'visible' : ''
        }`}
      >
        <ArrowUp size={18} strokeWidth={1.5} />
      </button>
    </>
  );
};
