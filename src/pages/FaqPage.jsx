import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const FAQS = [
  {
    q: 'How does the 5/year late-entry limit work?',
    a: 'Each student can have up to 5 approved late entries per calendar year. The quota automatically resets on the 1st of every year. Once 5 entries are used, further normal requests are blocked, action will be taken, and an automatic notification is sent to the Hostel Warden and Student Affairs.',
  },
  {
    q: 'How do I install the Android APK or iOS App?',
    a: 'Tap Android APK or iOS App on the Home page to download the build, or open the Installation Guide for step-by-step Android & iOS setup instructions.',
  },
  {
    q: 'Can I explore the app without a college login?',
    a: 'Yes! The app includes a built-in Demo Mode on the login screen—simply pick any of the 6 roles (Student, Coordinator, Faculty, Warden, Guard, or Super Admin) to explore its screens.',
  },
  {
    q: 'Is my personal data stored inside the gate barcode?',
    a: 'No. The app generates an opaque signed token—personal details are never encoded in the barcode itself, and gate guards only see the minimum information needed to verify entry or exit.',
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="py-12 lg:py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-pink-600">Frequently Asked Questions</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1D2759]">Got Questions? We&apos;ve Got Answers</h1>
        </motion.div>

        <div className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className="bg-white border border-slate-200/90 rounded-[20px] p-6 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left font-bold text-[#1D2759] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="text-slate-400 shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
