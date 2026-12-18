import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Features & Roles' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
];

export default function Navbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setMobileOpen(false);
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => handleNav('overview')}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <motion.img
              whileHover={{ rotate: 12, scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              src="/assets/logos/app-logo.jpg"
              alt="Late Entry Management App Logo"
              className="w-10 h-10 rounded-full object-cover shadow-sm"
            />
            <div>
              <span className="block font-bold text-[#1D2759] text-base leading-tight">Hostel Management</span>
              <span className="block text-xs text-slate-500 font-medium">Late-Entry &amp; Gate Platform</span>
            </div>
          </button>

          {/* Desktop Nav with Shared LayoutId Pill */}
          <nav className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-600" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative px-3.5 py-2 rounded-full transition-colors cursor-pointer ${
                    isActive ? 'text-[#1D2759] font-bold' : 'hover:text-[#1D2759]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-[#EAE6F7] rounded-full -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNav('download')}
              className="ml-3 btn-shimmer bg-[#1D2759] hover:bg-[#141C42] text-white px-5 py-2.5 rounded-full text-sm font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download APK
            </motion.button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-xl text-[#1D2759] hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left block px-3.5 py-2.5 rounded-xl font-semibold text-sm cursor-pointer ${
                  activePage === item.id ? 'bg-[#EAE6F7] text-[#1D2759]' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('download')}
              className="w-full bg-[#1D2759] text-white py-2.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <Download className="w-4 h-4" />
              Download APK
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
