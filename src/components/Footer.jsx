import { motion } from 'framer-motion';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Powered By — University + IEC Logos */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-col items-center justify-center gap-3"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">Powered by</p>
          <div className="flex flex-nowrap items-center justify-center gap-3 sm:gap-5 max-w-full">
            <motion.img
              whileHover={{ scale: 1.08, rotate: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 16 }}
              src="/assets/logos/university-logo.png"
              alt="Siksha 'O' Anusandhan University Logo"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-contain shrink-0"
            />

            <span className="h-8 w-px bg-slate-200 shrink-0" aria-hidden="true" />

            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <motion.div
                whileHover={{ scale: 1.08, rotate: 4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden shrink-0"
              >
                <img
                  src="/assets/logos/iec-club-logo.jpg"
                  alt="Innovation & Entrepreneurship Cell Logo"
                  className="w-full h-full object-cover scale-110"
                />
              </motion.div>
              <div className="text-left min-w-0">
                <p className="text-xs sm:text-base font-extrabold text-[#1D2759] tracking-tight leading-tight">
                  Innovation &amp; Entrepreneurship Cell
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 mt-0.5">
                  IEC Campus Technical &amp; Product Initiative
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div id="contact" className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 Late Entry Management</p>
          <div className="flex flex-wrap items-center justify-center gap-6 font-medium">
            <button type="button" onClick={() => { onNavigate('features'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#1D2759] cursor-pointer">
              Features
            </button>
            <button type="button" onClick={() => { onNavigate('download'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#1D2759] cursor-pointer">
              Download APK
            </button>
            <a href="mailto:iec@college.edu?subject=Hostel%20Management%20APK%20Support" className="text-[#1D2759] font-bold hover:underline">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
