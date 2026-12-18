import { motion } from 'framer-motion';
import { Users, Lock, QrCode, Bell } from 'lucide-react';

const CARDS = [
  {
    icon: Users,
    bg: 'bg-[#EAE6F7]',
    fg: 'text-[#1D2759]',
    title: 'Role-Specific Workflows',
    desc: 'Tailored screens for Students, Club Coordinators, Faculty / Student Affairs, Hostel Wardens, Gate Guards, and Super Admins—each with strictly scoped permissions.',
  },
  {
    icon: Lock,
    bg: 'bg-indigo-50',
    fg: 'text-indigo-700',
    title: 'Backend-Enforced Security',
    desc: 'Powered by Java Spring Boot, PostgreSQL, and JWT authentication so yearly late-entry quotas, gate scans, and hostel isolation remain tamper-proof.',
  },
  {
    icon: QrCode,
    bg: 'bg-emerald-50',
    fg: 'text-emerald-700',
    title: 'Opaque Barcode Gate Verification',
    desc: 'Students carry a signed, opaque barcode token that never exposes personal details, while guards get instant Allowed, Blocked, or Special Permission decisions.',
  },
  {
    icon: Bell,
    bg: 'bg-pink-50',
    fg: 'text-pink-600',
    title: 'Instant Notifications & Audit Trail',
    desc: 'Every approval, rejection, and gate scan is logged with timestamps and delivered asynchronously to Students, Wardens, and Student Affairs.',
  },
];

export default function AboutPage() {
  return (
    <div className="py-12 lg:py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white border border-slate-200/90 rounded-[24px] p-7 sm:p-10 space-y-5 shadow-sm"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-50 text-pink-600 text-xs font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-600"></span>
            About the Platform
          </span>
          <p className="text-lg sm:text-xl font-medium text-slate-700 leading-relaxed max-w-3xl">
            The <strong className="text-[#1D2759] font-extrabold">Late Entry Management System</strong> digitizes every step of campus hostel movement—replacing manual paper registers with verified digital outing permissions, yearly late-entry tracking, and real-time barcode gate verification.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <span className="px-3.5 py-1.5 rounded-full bg-[#F4F2FA] text-[#1D2759] text-xs font-bold">Flutter Android &amp; iOS</span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#F4F2FA] text-[#1D2759] text-xs font-bold">Spring Boot + PostgreSQL</span>
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">5 / Year Policy &amp; Gate Security</span>
          </div>
        </motion.section>

        <div className="grid sm:grid-cols-2 gap-6">
          {CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, type: 'spring', stiffness: 230, damping: 22 }}
                whileHover={{ y: -4, boxShadow: '0 14px 32px rgba(29, 39, 89, 0.08)' }}
                className="bg-white border border-slate-200/90 rounded-[20px] p-7 space-y-3 shadow-sm"
              >
                <div className={`w-11 h-11 rounded-2xl ${card.bg} ${card.fg} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-[#1D2759]">{card.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
