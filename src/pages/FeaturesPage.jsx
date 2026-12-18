import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

const ROLES = [
  {
    id: 'super-admin',
    tab: '1. Super Admin',
    badge: 'Global System Authority',
    badgeStyle: 'bg-[#EAE6F7] text-[#1D2759]',
    title: 'Super Admin Console',
    desc: 'Full visibility across all hostels, user accounts, security keys, and system-wide audit trails.',
    bullets: [
      'Create, update, deactivate accounts and assign roles across hostels.',
      'Rotate JWT signing keys (kid) and revoke compromised sessions.',
      'Approve coordinator & student registrations, cross-hostel access, and acting wardens.',
      'Manage CSV bulk student imports and inspect immutable audit logs.',
    ],
    images: ['/assets/screenshots/super-admin.jpg', '/assets/screenshots/users-roles.jpg'],
  },
  {
    id: 'warden',
    tab: '2. Hostel Warden',
    badge: 'Hostel Operations',
    badgeStyle: 'bg-[#EAE6F7] text-[#1D2759]',
    title: 'Hostel Dashboard / Warden',
    desc: 'Manage hostel-specific attendance, room/bed capacity, inside/outside student tracking, and delegation.',
    bullets: [
      'Live counts of students Inside, Outside, On Approved Leave, and Pending.',
      'Daily & room-wise attendance marking with audited correction workflows.',
      'Request scoped, time-limited data access from other hostels.',
      'Initiate temporary Acting Warden replacement without losing primary ownership.',
    ],
    images: ['/assets/screenshots/warden-dashboard.jpg', '/assets/screenshots/hostels.jpg'],
  },
  {
    id: 'guard',
    tab: '3. Gate Guard',
    badge: 'Gate Security',
    badgeStyle: 'bg-emerald-50 text-emerald-700',
    title: 'Gate Guard & Barcode Scanner',
    desc: 'Fast, privacy-minimal verification screen built for high-throughput campus gates.',
    bullets: [
      'Scan opaque student barcode/QR tokens with instant Entry/Exit detection.',
      'Color-coded decisions: Green (Allowed), Red (Blocked), Orange (Special Permission).',
      'Prevents duplicate scans within 2 minutes via backend idempotency locking.',
      "View today's expected late-entry returns and recent gate activity.",
    ],
    images: ['/assets/screenshots/gate-scanner.jpg'],
  },
  {
    id: 'faculty',
    tab: '4. Faculty / Student Affairs',
    badge: 'Late-Entry Authority',
    badgeStyle: 'bg-pink-50 text-pink-600',
    title: 'Admin / Faculty / Student Affairs',
    desc: 'Reviews late-entry requests, enforces the 5/year quota, and approves coordinator registrations.',
    bullets: [
      'Approve or reject student late-entry requests with mandatory audit tracking.',
      'Authorize emergency overrides beyond the 5-entry yearly cap when justified.',
      'Approve or reject Student Coordinator registrations and review hostel reports.',
    ],
    images: ['/assets/screenshots/login.jpg'],
  },
  {
    id: 'coordinator',
    tab: '5. Student Coordinator',
    badge: 'Club & Outing Permissions',
    badgeStyle: 'bg-amber-50 text-amber-700',
    title: 'Student Coordinator',
    desc: "Verified club coordinators review assigned students' daytime outing permission requests.",
    bullets: [
      'Registers with full name, registration number, hostel, and mandatory club name.',
      'Account stays inactive until approved by Super Admin or authorized Faculty.',
      'Approve/reject assigned student permission requests and add remarks.',
    ],
    images: ['/assets/screenshots/users-roles.jpg'],
  },
  {
    id: 'student',
    tab: '6. Student',
    badge: 'Campus Resident',
    badgeStyle: 'bg-[#EAE6F7] text-[#1D2759]',
    title: 'Student Portal',
    desc: 'Digital ID barcode, outing permissions, yearly late-entry tracker, and attendance history.',
    bullets: [
      'View profile, hostel/room allocation, live inside/outside status, and gate barcode.',
      'Submit outing permissions & late-entry requests with mandatory reasons.',
      'Track remaining yearly late-entry quota (5 max/year) and receive push alerts.',
    ],
    images: ['/assets/screenshots/login.jpg'],
  },
];

export default function FeaturesPage() {
  const [activeId, setActiveId] = useState('super-admin');
  const current = ROLES.find((r) => r.id === activeId) || ROLES[0];

  return (
    <div className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1D2759]">One APK, Six Dedicated Role Experiences</h1>
          <p className="text-slate-600 mt-4 text-lg">
            Every account signs into a tailored interface enforced by Spring Security RBAC and hostel-level data isolation. Select a role below to inspect its screens and permissions.
          </p>
        </motion.div>

        {/* Interactive Role Switcher with Shared LayoutId */}
        <section>
          <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="User Roles">
            {ROLES.map((role) => {
              const isSelected = role.id === activeId;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setActiveId(role.id)}
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-white border-[#1D2759]'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-[#EAE6F7] hover:text-[#1D2759]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="role-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-0 bg-[#1D2759] rounded-full -z-0"
                    />
                  )}
                  <span className="relative z-10">{role.tab}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="bg-white border border-slate-200/90 rounded-[24px] shadow-sm p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${current.badgeStyle}`}>
                  {current.badge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D2759]">{current.title}</h2>
                <p className="text-slate-600">{current.desc}</p>
                <ul className="space-y-2.5 text-sm text-slate-700 pt-2">
                  {current.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex justify-center gap-4">
                {current.images.map((src, idx) => (
                  <motion.div
                    key={src + idx}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.08, type: 'spring', stiffness: 250, damping: 22 }}
                    whileHover={{ y: -6 }}
                    className={`phone-frame ${current.images.length > 1 ? 'w-[210px]' : 'w-[240px]'} ${
                      idx === 1 ? 'hidden sm:block' : ''
                    }`}
                  >
                    <img src={src} alt={current.title} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Yearly Late-Entry Policy Table */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="bg-white border border-slate-200/90 rounded-[24px] shadow-sm p-6 sm:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-extrabold text-[#1D2759]">Yearly Late-Entry Policy Enforcement</h2>
              <p className="text-sm text-slate-600 mt-1">
                Only approved, valid requests consume quota. Counter resets automatically on the 1st of every calendar year.
              </p>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold self-start">
              Max 5 Approved / Year
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1D2759] text-white">
                  <th className="py-3 px-4 rounded-tl-xl font-semibold">Approved Entries</th>
                  <th className="py-3 px-4 font-semibold">Remaining Quota</th>
                  <th className="py-3 px-4 rounded-tr-xl font-semibold">System Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 px-4 font-semibold text-[#1D2759]">1 to 4 entries</td>
                  <td className="py-3 px-4 text-emerald-700 font-semibold">4 down to 1 remaining</td>
                  <td className="py-3 px-4 text-slate-600">Normal request allowed; notifies Student, Main Office &amp; Warden.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-[#1D2759]">5 entries (Limit reached)</td>
                  <td className="py-3 px-4 text-rose-600 font-semibold">0 remaining</td>
                  <td className="py-3 px-4 text-slate-600">
                    Further normal requests are blocked; action will be taken and an automatic notification is sent to the Hostel Warden and Student Affairs.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
