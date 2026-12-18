import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Preloader() {
  const [done, setDone] = useState(false);
  const overlayRef = useRef(null);
  const circleMaskRef = useRef(null);
  const logoWrapRef = useRef(null);
  const titleRef = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDone(true);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        logoWrapRef.current,
        { scale: 0.45, opacity: 0, rotate: -18 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.55, ease: 'back.out(1.7)' }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 12, letterSpacing: '0.36em' },
          { opacity: 1, y: 0, letterSpacing: '0.22em', duration: 0.4, ease: 'power2.out' },
          '-=0.25'
        )
        .to(
          circleMaskRef.current,
          { attr: { r: '130%' }, duration: 0.78, ease: 'expo.inOut' },
          '+=0.15'
        )
        .to(
          logoWrapRef.current,
          { scale: 2.3, opacity: 0, duration: 0.55, ease: 'power3.in' },
          '<'
        );
    },
    { scope: overlayRef }
  );

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center select-none pointer-events-none"
    >
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <mask id="gsap-cutout-mask">
            <rect width="100%" height="100%" fill="white" />
            <circle ref={circleMaskRef} cx="50%" cy="50%" r="0%" fill="black" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="#1D2759" mask="url(#gsap-cutout-mask)" />
      </svg>

      <div ref={logoWrapRef} className="relative z-10 flex flex-col items-center">
        <div className="w-28 h-28 rounded-full overflow-hidden shadow-2xl ring-4 ring-white/25">
          <img
            src="/assets/logos/app-logo.jpg"
            alt="Late Entry Management Logo"
            className="w-full h-full object-cover"
          />
        </div>
        <p ref={titleRef} className="mt-5 text-xs font-extrabold uppercase text-white/90">
          Late Entry Management
        </p>
      </div>
    </div>
  );
}
