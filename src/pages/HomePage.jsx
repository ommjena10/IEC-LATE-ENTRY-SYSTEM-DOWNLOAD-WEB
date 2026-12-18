import { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Users, Clock, Database, Zap, QrCode, ArrowRight, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SCREENS = [
  {
    id: 'student',
    label: 'Student',
    img: '/assets/screenshots/login.jpg',
    title: 'Student Portal & Role Sign-In',
    desc: 'Secure JWT authentication with instant Demo Mode across Student and staff roles.',
  },
  {
    id: 'scanner',
    label: 'Scanner',
    img: '/assets/screenshots/gate-scanner.jpg',
    title: 'Barcode Gate Scanner',
    desc: 'Instant camera barcode verification for Entry/Exit with duplicate scan protection.',
  },
];

const STATS = [
  {
    target: 6,
    prefix: '',
    suffix: '',
    label: 'Role Dashboards',
    sub: 'Student to Admin',
    icon: Users,
    bg: 'bg-[#EAE6F7]',
    fg: 'text-[#1D2759]',
    valColor: 'text-[#1D2759]',
  },
  {
    target: 5,
    prefix: '',
    suffix: ' / yr',
    label: 'Late-Entry Quota',
    sub: 'Auto yearly reset',
    icon: Clock,
    bg: 'bg-pink-50',
    fg: 'text-pink-600',
    valColor: 'text-[#1D2759]',
  },
  {
    target: 55,
    prefix: '',
    suffix: 'L+',
    label: 'Record Scale',
    sub: 'PostgreSQL ready',
    icon: Database,
    bg: 'bg-indigo-50',
    fg: 'text-indigo-700',
    valColor: 'text-[#1D2759]',
  },
  {
    target: 300,
    prefix: '<',
    suffix: 'ms',
    label: 'p95 API Target',
    sub: 'Fast gate scans',
    icon: Zap,
    bg: 'bg-emerald-50',
    fg: 'text-emerald-600',
    valColor: 'text-emerald-600',
  },
];

export default function HomePage({ onNavigate }) {
  const [activeScreen, setActiveScreen] = useState(SCREENS[0]);
  const pageRef = useRef(null);
  const phoneStageRef = useRef(null);

  // 3D Tilt Physics for Dual-Phone Showcase
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [11, -11]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-13, 13]), { stiffness: 180, damping: 20 });

  // GSAP + ScrollTrigger Choreographed Animations
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // 1. Hero Entrance Timeline (staggered after preloader)
      const heroTl = gsap.timeline({ delay: 0.95 });
      heroTl
        .from('.gsap-hero-logo', { scale: 0.78, opacity: 0, duration: 0.65, ease: 'back.out(1.6)' })
        .from('.gsap-hero-title', { y: 18, opacity: 0, duration: 0.45, ease: 'power3.out' }, '-=0.35')
        .from('.gsap-hero-btn', { y: 16, opacity: 0, stagger: 0.1, duration: 0.45, ease: 'back.out(1.5)' }, '-=0.25')
        .from('.gsap-hero-para', { y: 12, opacity: 0, duration: 0.45, ease: 'power2.out' }, '-=0.25');

      // 2. ScrollTrigger Parallax on Dual Phones
      gsap.to('.gsap-back-phone', {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: '.gsap-hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      // 3. ScrollTrigger.batch on Stat Cards + GSAP 0 -> Target Number Tweening (waits for preloader)
      gsap.set('.gsap-stat-card', { opacity: 0, y: 28 });

      const runStatCounters = (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.6,
          ease: 'power3.out',
          overwrite: true,
        });

        batch.forEach((card, i) => {
          const numEl = card.querySelector('.gsap-stat-num');
          if (!numEl) return;
          const target = Number(numEl.dataset.target || 0);
          const prefix = numEl.dataset.prefix || '';
          const suffix = numEl.dataset.suffix || '';
          const counter = { val: 0 };
          numEl.textContent = `${prefix}0${suffix}`;
          gsap.to(counter, {
            val: target,
            delay: 0.15 + i * 0.12,
            duration: 1.8,
            ease: 'power2.out',
            snap: { val: 1 },
            onUpdate: () => {
              numEl.textContent = `${prefix}${counter.val}${suffix}`;
            },
          });
        });
      };

      const startTimer = setTimeout(() => {
        ScrollTrigger.batch('.gsap-stat-card', {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => runStatCounters(batch),
        });
        ScrollTrigger.refresh();
      }, 1350);

      // 4. ScrollTrigger Stagger on Capability Cards
      gsap.from('.gsap-cap-card', {
        y: 36,
        opacity: 0,
        stagger: 0.15,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gsap-cap-grid',
          start: 'top 85%',
          once: true,
        },
      });

      return () => clearTimeout(startTimer);
    },
    { scope: pageRef }
  );

  const handleMouseMove = (e) => {
    if (!phoneStageRef.current) return;
    const rect = phoneStageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div ref={pageRef}>
      {/* Hero Section */}
      <section className="gsap-hero-section bg-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left: 1. Centered Large App Logo + Orbiting Ring + App Name, 2. Blue Android & iOS Buttons, 3. Paragraph */}
            <div className="lg:col-span-7 space-y-7 text-center">
              <div className="flex flex-col items-center gap-5">
                <div className="gsap-hero-logo relative flex flex-col items-center justify-center">
                  {/* Soft Ambient Sky Glow */}
                  <motion.span
                    animate={{ scale: [1, 1.12, 1], opacity: [0.28, 0.45, 0.28] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-4 rounded-full bg-sky-400/25 blur-2xl -z-10"
                    aria-hidden="true"
                  />

                  {/* 3D Floating Medallion Logo with Glossy Sweep */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.07, rotateY: 12, rotateX: -8 }}
                    whileTap={{ scale: 0.96 }}
                    style={{ transformStyle: 'preserve-3d', perspective: 800 }}
                    className="btn-shimmer relative z-10 w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden shadow-xl cursor-pointer"
                  >
                    <img
                      src="/assets/logos/app-logo.jpg"
                      alt="Late Entry Management App Logo"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Dynamic Ground Shadow that breathes in sync with float */}
                  <motion.span
                    animate={{ scaleX: [1, 0.84, 1], opacity: [0.22, 0.12, 0.22] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="mt-3 w-36 sm:w-44 h-3 rounded-full bg-indigo-950/30 blur-md"
                    aria-hidden="true"
                  />
                </div>

                <h1 className="gsap-hero-title text-2xl sm:text-3xl font-extrabold text-[#1D2759] tracking-tight">
                  Late Entry Management
                </h1>
              </div>

              {/* Store-Style Download Buttons (Both Blue Side-by-Side) */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                  <motion.a
                    whileHover={{ y: -4, scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                    href="/apk/iec-hostel-management-v1.0.0.apk"
                    download
                    className="gsap-hero-btn btn-shimmer bg-[#1D2759] text-white hover:bg-[#141C42] px-4 py-3.5 rounded-2xl shadow-lg shadow-indigo-950/15 inline-flex items-center justify-center gap-2.5"
                  >
                    <svg className="w-6 h-6 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 00-.83.22l-1.88 3.24a11.43 11.43 0 00-8.94 0L5.65 5.67a.643.643 0 00-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.81 10.81 0 001 18h22a10.81 10.81 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
                    </svg>
                    <div className="text-left">
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-indigo-200 leading-none">Direct Download</span>
                      <span className="block text-sm font-extrabold text-white mt-0.5 whitespace-nowrap">Android APK</span>
                    </div>
                  </motion.a>

                  <motion.a
                    whileHover={{ y: -4, scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                    href="/ios/iec-hostel-management-v1.0.0.ipa"
                    download
                    className="gsap-hero-btn btn-shimmer bg-[#1D2759] text-white hover:bg-[#141C42] px-4 py-3.5 rounded-2xl shadow-lg shadow-indigo-950/15 inline-flex items-center justify-center gap-2.5"
                  >
                    <svg className="w-6 h-6 text-white shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.67-.81 1.12-1.94.99-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1 2.97 1.07.08 2.16-.53 2.83-1.34z" />
                    </svg>
                    <div className="text-left">
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-indigo-200 leading-none">Direct Download</span>
                      <span className="block text-sm font-extrabold text-white mt-0.5 whitespace-nowrap">iOS App</span>
                    </div>
                  </motion.a>
                </div>

                <div className="gsap-hero-para">
                  <motion.button
                    type="button"
                    whileHover={{ x: 3 }}
                    onClick={() => {
                      onNavigate('download');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-[#1D2759] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    Installation Guide <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </div>

              <div className="gsap-hero-para max-w-xl mx-auto">
                <p className="text-lg text-slate-600 leading-relaxed">
                  Replacing paper registers with instant late-entry approvals, barcode gate scans, and live hostel tracking.
                </p>
              </div>
            </div>

            {/* Right: 3D Interactive Dual-Phone Showcase + Floating Status Pills */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                ref={phoneStageRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ perspective: 1100 }}
                className="relative flex items-center justify-center w-full max-w-[380px] py-4"
              >
                {/* Floating Badge Top-Left */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-md text-[11px] font-bold text-[#1D2759] absolute -left-2 top-8 z-20"
                >
                  <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                  5 / Year Quota
                </motion.div>

                {/* Floating Badge Bottom-Right */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-emerald-200 shadow-md text-[11px] font-bold text-emerald-700 absolute -right-2 bottom-10 z-20"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Gate Verified
                </motion.div>

                <motion.div
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  className="relative flex items-center justify-center"
                >
                  {/* Secondary Back Phone (GSAP ScrollTrigger Parallax) */}
                  <div className="gsap-back-phone hidden sm:block phone-frame w-[205px] -mr-14 translate-y-6 -rotate-6 opacity-95 scale-95">
                    <img src="/assets/screenshots/gate-scanner.jpg" alt="Gate Scanner Screen" />
                  </div>

                  {/* Primary Foreground Phone with Smooth Screen Crossfade */}
                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="phone-frame w-[250px] sm:w-[265px] relative z-10"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeScreen.id}
                        src={activeScreen.img}
                        alt={activeScreen.title}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.03 }}
                        transition={{ duration: 0.25 }}
                      />
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 text-center max-w-xs"
                >
                  <p className="text-sm font-bold text-[#1D2759]">{activeScreen.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{activeScreen.desc}</p>
                </motion.div>
              </AnimatePresence>

              {/* Animated Screen Switcher Pills */}
              <div className="mt-4 flex justify-center gap-2 bg-slate-100 p-1 rounded-full" role="tablist" aria-label="App screen previews">
                {SCREENS.map((scr) => {
                  const isSelected = activeScreen.id === scr.id;
                  return (
                    <button
                      key={scr.id}
                      type="button"
                      onClick={() => setActiveScreen(scr)}
                      className={`relative px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        isSelected ? 'text-white' : 'text-slate-600 hover:text-[#1D2759]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="screen-pill-indicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                          className="absolute inset-0 bg-[#1D2759] rounded-full -z-0"
                        />
                      )}
                      <span className="relative z-10">{scr.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip (4 GSAP ScrollTrigger.batch Stat Cards) */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -6, boxShadow: '0 16px 36px rgba(29, 39, 89, 0.1)' }}
                  className="gsap-stat-card bg-white border border-slate-200/80 rounded-[20px] p-5 sm:p-6 flex flex-col items-center text-center shadow-sm"
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.12 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 16 }}
                    className={`w-11 h-11 rounded-2xl ${stat.bg} ${stat.fg} flex items-center justify-center mb-3`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                  <p
                    className={`gsap-stat-num text-2xl sm:text-3xl font-extrabold ${stat.valColor} leading-none whitespace-nowrap`}
                    data-target={stat.target}
                    data-prefix={stat.prefix}
                    data-suffix={stat.suffix}
                  >
                    {stat.prefix}0{stat.suffix}
                  </p>
                  <p className="text-xs font-bold text-slate-700 mt-1.5">{stat.label}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{stat.sub}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Capabilities Grid (GSAP ScrollTrigger Stagger) */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-600">Core Platform Capabilities</span>
            <h2 className="text-3xl font-extrabold text-[#1D2759] mt-2">Making Hostel Late-Entry Simple &amp; Hassle-Free</h2>
            <p className="text-slate-600 mt-3">
              From student outing permissions to backend-enforced yearly late-entry limits and gate barcode audits.
            </p>
          </div>

          <div className="gsap-cap-grid grid md:grid-cols-2 gap-6">
            <motion.article
              whileHover={{ y: -5, boxShadow: '0 16px 36px rgba(29, 39, 89, 0.1)' }}
              className="gsap-cap-card bg-white border border-slate-200/80 rounded-[20px] p-7 shadow-sm"
            >
              <motion.div
                whileHover={{ rotate: 12 }}
                className="w-12 h-12 rounded-2xl bg-[#EAE6F7] text-[#1D2759] flex items-center justify-center mb-5"
              >
                <Clock className="w-6 h-6" />
              </motion.div>
              <h3 className="text-xl font-bold text-[#1D2759]">5/Year Late-Entry Quota</h3>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                Automatically caps approved late entries at 5 per calendar year with server-side transaction locking, yearly resets, and emergency override auditing.
              </p>
            </motion.article>

            <motion.article
              whileHover={{ y: -5, boxShadow: '0 16px 36px rgba(29, 39, 89, 0.1)' }}
              className="gsap-cap-card bg-white border border-slate-200/80 rounded-[20px] p-7 shadow-sm"
            >
              <motion.div
                whileHover={{ rotate: -12 }}
                className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5"
              >
                <QrCode className="w-6 h-6" />
              </motion.div>
              <h3 className="text-xl font-bold text-[#1D2759]">Opaque Barcode Gate Scanner</h3>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                Guards scan signed student tokens with instant Allowed (Green), Blocked (Red), or Special Permission (Amber) decisions and idempotency protection.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="pb-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D2759]">Ready to try the Hostel Management APK?</h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-xl">
                Install on any Android 8.0+ or iOS device. Switch between all 6 roles instantly in Demo Mode or connect to your Spring Boot backend.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  onNavigate('download');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-shimmer bg-[#1D2759] hover:bg-[#141C42] text-white font-bold px-6 py-3.5 rounded-full text-sm cursor-pointer"
              >
                Download APK &amp; Guide
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  onNavigate('features');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white text-[#1D2759] border border-slate-300 hover:bg-[#EAE6F7] font-semibold px-6 py-3.5 rounded-full text-sm cursor-pointer"
              >
                Explore 6 Roles
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
